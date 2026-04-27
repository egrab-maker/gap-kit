# Hamburger Navigation

A mobile-style slide-out navigation drawer that covers the viewport with a dark overlay. Contains the sister-brand bar, a search field, department links with right chevrons, and secondary utility links on a subtle gray background.

## Usage

```jsx
import { HamburgerNav } from "@stoovles/gap-kit";

const [navOpen, setNavOpen] = useState(false);

<HamburgerNav
  open={navOpen}
  onClose={() => setNavOpen(false)}
  sections={[
    {
      items: [
        { label: "New", hasChildren: true, onClick: () => {} },
        { label: "Women", hasChildren: true, onClick: () => {} },
        { label: "Men", hasChildren: true, onClick: () => {} },
        { label: "Sale", hasChildren: true, onClick: () => {} },
      ],
    },
    {
      secondary: true,
      items: [
        { label: "Customer Service" },
        { label: "Orders & Returns" },
        { label: "Gift Cards", hasChildren: true },
        { label: "Find a Store" },
        { label: "Sign In" },
      ],
    },
  ]}
  onSearch={(q) => navigate(`/search?q=${q}`)}
/>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `open` | `boolean` | **required** | Whether the drawer is visible |
| `onClose` | `() => void` | **required** | Called to close the drawer |
| `sections` | `HamburgerNavSection[]` | **required** | Nav sections |
| `headerSlot` | `ReactNode` | — | Content above the search (e.g. brand bar, promo) |
| `searchPlaceholder` | `string` | `"Search Gap"` | Search input placeholder |
| `onSearch` | `(value: string) => void` | — | Fires on Enter in search |

### HamburgerNavSection

| Field | Type | Description |
|-------|------|-------------|
| `items` | `HamburgerNavItem[]` | Nav items in this section |
| `secondary` | `boolean` | Gray background for utility links |

### HamburgerNavItem

| Field | Type | Description |
|-------|------|-------------|
| `label` | `string` | Display text |
| `href` | `string` | Optional link URL (renders `<a>` vs `<button>`) |
| `hasChildren` | `boolean` | Shows a right chevron |
| `onClick` | `() => void` | Click callback |

## Visual reference

- **Overlay:** 30% dark transparent background covering the full viewport
- **Panel:** 350px wide, white, slides in from the left
- **Search:** 44px bordered input with magnifying glass icon
- **Nav rows:** 16px text, 24px top padding per row, right chevron for expandable items
- **Secondary section:** subtle gray background (#f7f7f7)
- **Close button:** White X icon positioned to the right of the panel

## Tips

- The hamburger nav is a fixed-position overlay — it blocks all content behind it.
- Always provide `onClose`; the overlay click and X button both trigger it.
- Split navigation into primary (departments) and secondary (utility) sections.
