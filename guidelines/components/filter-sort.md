# Filter & Sort

A two-part filtering system for PLPs: **FilterControls** (horizontal chip bar with active filters) and **FilterDrawer** (a slide-out drawer with accordion sections containing interactive filter inputs).

## Usage

FilterControls and FilterDrawer work together. Clicking a chip in FilterControls opens the FilterDrawer with the corresponding section pre-expanded.

```jsx
import { useState } from "react";
import {
  FilterControls,
  FilterDrawer,
  Checkbox,
  CheckboxGroup,
  Selector,
  SelectorSwatch,
  SwatchGrid,
  RangeSlider,
  RadioGroup,
  Radio,
} from "@stoovles/gap-kit";

function ProductListingFilters() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [expandedSection, setExpandedSection] = useState(undefined);

  const chips = [
    { label: "Filter & Sort", value: "filter-sort" },
    { label: "Category", value: "category" },
    { label: "Size", value: "size" },
    { label: "Color", value: "color" },
    { label: "Price", value: "price" },
  ];

  const sections = [
    {
      title: "Category",
      count: 12,
      subtitle: "All categories",
      children: (
        <CheckboxGroup>
          <Checkbox label="Tops" />
          <Checkbox label="Dresses" />
          <Checkbox label="Jeans" />
          <Checkbox label="Pants" />
          <Checkbox label="Shorts" />
          <Checkbox label="Sweaters" />
        </CheckboxGroup>
      ),
    },
    {
      title: "Size",
      count: 8,
      subtitle: "All sizes",
      children: (
        <Selector
          options={[
            { label: "XS", value: "xs" },
            { label: "S", value: "s" },
            { label: "M", value: "m" },
            { label: "L", value: "l" },
            { label: "XL", value: "xl" },
            { label: "XXL", value: "xxl" },
          ]}
        />
      ),
    },
    {
      title: "Color",
      count: 6,
      subtitle: "All colors",
      children: (
        <SwatchGrid>
          <SelectorSwatch color="#1A1A1A" label="Black" />
          <SelectorSwatch color="#FFFFFF" label="White" />
          <SelectorSwatch color="#2C3E50" label="Navy" />
          <SelectorSwatch color="#8BA3C7" label="Light Blue" />
          <SelectorSwatch color="#C4A882" label="Khaki" />
          <SelectorSwatch color="#D32F2F" label="Red" />
        </SwatchGrid>
      ),
    },
    {
      title: "Price",
      subtitle: "$0 – $200",
      children: (
        <RangeSlider min={0} max={200} defaultLow={0} defaultHigh={200} step={5} />
      ),
    },
    {
      title: "Sort By",
      children: (
        <RadioGroup name="sort">
          <Radio label="Featured" value="featured" />
          <Radio label="Newest" value="newest" />
          <Radio label="Price: Low to High" value="price-asc" />
          <Radio label="Price: High to Low" value="price-desc" />
          <Radio label="Top Rated" value="rating" />
        </RadioGroup>
      ),
    },
  ];

  const handleChipClick = (chipValue) => {
    const sectionIndex = chips.findIndex((c) => c.value === chipValue);
    // "filter-sort" chip (index 0) opens drawer with no section pre-expanded
    setExpandedSection(sectionIndex > 0 ? sectionIndex - 1 : undefined);
    setDrawerOpen(true);
  };

  return (
    <>
      <FilterControls
        chips={chips}
        onChipClick={handleChipClick}
        activeFilters={[
          { label: "Blue", value: "color-blue" },
          { label: "Size: M", value: "size-m" },
        ]}
        onRemoveFilter={(val) => console.log("remove", val)}
        onClearAll={() => console.log("clear all")}
        resultCount="128 Results"
      />

      <FilterDrawer
        open={drawerOpen}
        title="Filter & Sort"
        onClose={() => setDrawerOpen(false)}
        sections={sections}
        defaultExpandedIndex={expandedSection}
        applyLabel="View 128 Results"
        onApply={() => setDrawerOpen(false)}
      />
    </>
  );
}
```

## Props — FilterControls

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `chips` | `FilterChip[]` | `[]` | Available filter chips |
| `activeChip` | `string` | — | Currently active chip value |
| `onChipClick` | `(value: string) => void` | — | Chip click handler — use this to open the drawer |
| `activeFilters` | `ActiveFilter[]` | `[]` | Active filter tags shown below the chips |
| `onRemoveFilter` | `(value: string) => void` | — | Called when an active filter tag's X is clicked |
| `onClearAll` | `() => void` | — | Called when "Clear all" is clicked |
| `resultCount` | `string` | — | Result count text, e.g. "128 Results" |

## Props — FilterDrawer

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `open` | `boolean` | **required** | Whether the drawer is visible |
| `title` | `string` | `"Filter & Sort"` | Drawer header title |
| `onClose` | `() => void` | **required** | Close handler |
| `sections` | `FilterSection[]` | `[]` | Accordion filter sections |
| `defaultExpandedIndex` | `number` | — | Index of the section to auto-expand when the drawer opens |
| `applyLabel` | `string` | `"Apply"` | Apply button label |
| `onApply` | `() => void` | — | Apply callback (renders the button when provided) |

## Filter type → Component mapping

Each filter section's `children` should use the appropriate input component:

```
What type of filter is this?

├─ Multi-select from a list (Category, Brand, Style)?
│  └─ CheckboxGroup + Checkbox
│
├─ Single-select size or option (Size, Length)?
│  └─ Selector
│
├─ Color or pattern selection (Color)?
│  └─ SwatchGrid + SelectorSwatch
│
├─ Numeric range (Price, Rating)?
│  └─ RangeSlider (or PriceFilter for price with min/max inputs)
│
└─ Single-select sort order (Sort By)?
   └─ RadioGroup + Radio
```

## Wiring chips to drawer sections

The key pattern for connecting chip clicks to the correct drawer section:

1. Define chips and sections in the same order (excluding the "Filter & Sort" chip which is always first)
2. When a chip is clicked, find its index and map it to the corresponding section index
3. Pass that index as `defaultExpandedIndex` to `FilterDrawer`
4. The "Filter & Sort" chip opens the drawer with no section pre-expanded (user can browse all)

## Visual reference

### FilterControls
- **Chips:** Bordered pills, 16px text; active chip gets 2px accent border
- **"Filter & Sort" chip:** Includes a small filter icon to the left
- **Active tags:** Compact pills with accent border + X close icon
- **"Clear all":** Underlined text link
- **Result count:** Small 10px secondary text

### FilterDrawer
- **Width:** 320px, slides in from the right
- **Header:** 20px title + close X, 24px padding
- **Sections:** Each has a subtle divider, title with optional (count) and subtitle, chevron toggle
- **Section content:** Interactive filter inputs (Checkboxes, Selectors, Swatches, Sliders, Radios)
- **Apply button:** Full-width primary button at the bottom

## Tips

- FilterControls and FilterDrawer are separate components — use them together for the full filtering experience
- Each section's `children` should contain interactive components, not static text
- Use `defaultExpandedIndex` to open the drawer to the section matching the clicked chip
- Show `resultCount` so the user knows how many items match the current filters
- The apply button label can include the result count (e.g. "View 128 Results") for extra clarity
- The "Filter & Sort" chip value should be `"filter-sort"` to trigger the filter icon rendering
