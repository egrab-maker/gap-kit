# Gap 1.0.0 Design System

## Brand identity

Gap 1.0.0 is defined by simplicity and structure:

- **Typeface**: Gap Sans — a single sans-serif family at weight 400 for all UI text
- **Corner style**: Sharp — 0px border radius on buttons, inputs, cards, and selectors
- **Accent color**: Deep blue `#031ba1` — used for links, active states, and focus rings
- **Surface strategy**: White backgrounds with black/gray type; hierarchy is driven by weight and spacing, not color
- **Density**: Comfortable — generous padding, clear touch targets (44px minimum button height)

## Package contents

The `@stoovles/gap-kit` npm package ships:

| Export | Description |
|---|---|
| `@stoovles/gap-kit` | React components (ES module) |
| `@stoovles/gap-kit/styles.css` | Design tokens + component CSS |

## Reading order

**Read before writing any code:**

1. This file (`overview.md`) — brand character and package structure
2. `setup.md` — CSS import and usage instructions
3. `foundations/` — color, typography, spacing, borders

**Read on-demand:**

- `ts/overvicomponenew.md` — full component catalog with alternative names
- `components/{name}.md` — read BEFORE using a specific component
- `composition/` — page-level layout patterns (Buy Box, Recommendations)

## Workflows

### Before using a component

1. Check `components/overview.md` for the component catalog
2. Read `components/{name}.md` for the specific component
3. Follow all rules, valid props, and usage notes in the guidelines file

### When building a layout

1. Read `composition/` files for page-level patterns
2. Use the template components (GlobalHeader, GlobalFooter, MegaNav, HamburgerNav) for navigation chrome
3. Apply spacing tokens from `foundations/spacing.md` for consistent layouts
4. Use semantic color tokens for brand consistency

## Default page structure

By default, include these structural elements on every page:

- `GlobalHeader` at the top
- `MegaNav` directly below the GlobalHeader on desktop layouts (use `HamburgerNav` on mobile)
- `GlobalFooter` at the bottom

Common page-type defaults:

- **Product listing pages** — include `FilterControls` above the product grid
- **Product detail pages** — include `Breadcrumb` below the MegaNav
- **Search results pages** — include `SearchInput` in the header area and `FilterControls` above results

Beyond these defaults, freely add any additional components, content sections, marketing blocks, or custom layouts that fit the prototype's purpose. The design system provides building blocks — combine them creatively.

## Guidelines

- Prefer design system components over raw HTML elements (e.g. `Button` over `<button>`, `TextInput` over `<input>`)
- Use spacing tokens (`--spacing-utk-l`, `--spacing-xl`) and color tokens (`--color-type-primary`, `--color-border-accent`) for consistency
- Gap uses weight 400 throughout — keep text at a single weight for brand consistency
- Border radius is 0px on interactive elements — the sharp-corner style is a key part of Gap's identity
- Use the `Icon` component for icons and `GapLogo` for the logo
