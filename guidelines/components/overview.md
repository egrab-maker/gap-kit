# Component Catalog

Always prefer components from `@stoovles/gap-kit` over plain HTML elements. Read a component's individual guidelines file BEFORE using it.

```tsx
import { Button, TextInput, Icon } from '@stoovles/gap-kit'
```

## Atoms

| Component | Alt names | Purpose | Guidelines |
|---|---|---|---|
| Icon | UI icon, system icon | Inline SVG icon from the icon set | icons.md |
| GapLogo | Logo, brand mark | Official Gap wordmark SVG | logo.md |
| Button | CTA, action button | Primary, secondary, critical actions | buttons.md |
| Checkbox, CheckboxGroup | Check, boolean input | Boolean selection with label | checkbox.md |
| Chip, ChipGroup | Tag, filter chip, pill | Selectable label for filtering or tagging | chip.md |
| Divider | Separator, rule, line | Horizontal or vertical visual separator | divider.md |
| Handle | Drag handle, slider thumb | Draggable circle control | handle.md |
| Link | Anchor, text link | Navigational text link | link.md |
| Price | Cost, price display | Formatted price with sale and percent-off | price.md |
| Radio, RadioGroup | Radio button, single select | Mutually exclusive selection | radio.md |
| Switch | Toggle, on/off | Boolean on/off toggle | switch.md |
| BopisSwitch | BOPIS toggle, store pickup | Store pickup toggle with store info | bopis-switch.md |
| TextInput | Text field, input field | Single-line text entry with label | text-input.md |

## Components

| Component | Alt names | Purpose | Guidelines |
|---|---|---|---|
| Accordion, AccordionItem | Collapsible, expandable | Vertically stacked expandable sections | accordion.md |
| Breadcrumb | Breadcrumbs, navigation trail | Hierarchical page path navigation | breadcrumb.md |
| Dropdown | Select, picker, combo box | Single selection from a dropdown list | dropdown.md |
| Notification | Alert, banner, toast | Inline status message (info, success, error, warning) | notification.md |
| Pagination | Pager, page navigation | Page-by-page navigation control | pagination.md |
| Popover | Tooltip, overlay, popup | Contextual floating content triggered by a reference element | popover.md |
| SelectorSwatch, SwatchGrid | Color swatch, swatch picker | Color/pattern selection squares | selector-swatch.md |
| Selector, SelectorGroup | Size selector, option picker | Size or option tile selection | selector.md |
| FulfillmentTile, Fulfillment | Shipping option, delivery | Delivery / pickup method selection tiles | fulfillment.md |
| RangeSlider, PriceFilter | Slider, range input | Dual-thumb range selection | slider.md |
| Tabs | Tab bar, tab switcher | Horizontal content tab switching | tabs.md |

## Templates

| Component | Alt names | Purpose | Guidelines |
|---|---|---|---|
| GlobalHeader | Header, top bar, brand bar | Site-wide top navigation with brand links, promo, account, bag | global-header.md |
| GlobalFooter | Footer, site footer | Site-wide bottom navigation with signup, links, social, legal | global-footer.md |
| SearchInput | Search bar, search field | Minimal search input with clear and submit | search-input.md |
| ProductCard | Product tile, product listing | Product image, name, price, color count, rating card | product-card.md |
| HamburgerNav | Mobile nav, drawer nav, slide menu | Mobile slide-out navigation drawer | hamburger-nav.md |
| MegaNav | Desktop nav, main navigation | Desktop horizontal nav with hover-triggered department dropdowns | mega-nav.md |
| FilterControls, FilterDrawer | Filters, facets, sort, refinement | Filter chips, active tags, and slide-out filter drawer | filter-sort.md |

## Common props

Most components accept:

- `className` — additional CSS class string
- `disabled` — boolean to disable the component

Form components additionally accept:

- `label` — field label text
- `onChange` — value change callback

## Button variant decision tree

```
What action does this button perform?

├─ A destructive or high-stakes action (delete, cancel order)?
│  └─ variant="critical"
│
├─ The primary call-to-action (add to bag, checkout, submit)?
│  └─ variant="primary"
│
└─ A secondary or supporting action (save for later, continue)?
   └─ variant="secondary"
```

## Input component selection

```
How should the user provide input?

├─ Choose from mutually exclusive options (visible)?
│  └─ RadioGroup
│
├─ Choose from a list (dropdown)?
│  └─ Dropdown
│
├─ Boolean on/off (toggle)?
│  └─ Switch
│
├─ Boolean on/off (form field with label)?
│  └─ Checkbox
│
├─ Select a color or pattern?
│  └─ SelectorSwatch / SwatchGrid
│
├─ Select a size or option?
│  └─ Selector / SelectorGroup
│
├─ Freeform short text?
│  └─ TextInput
│
└─ Search?
   └─ SearchInput
```

## Tips

- Prefer Gap Kit components when one fits the need
- Read the individual `components/{name}.md` file before using a component
- All component CSS classes use the `gap-` prefix to avoid naming collisions
- Components are uncontrolled by default but support controlled usage via `value` + `onChange` where applicable
