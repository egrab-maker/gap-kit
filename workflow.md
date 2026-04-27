# Workflow — How this kit was built

This document captures the plan that was executed to produce `@stoovles/gap-kit` from the Gap Figma libraries. It is intentionally retrospective: a record of the actual order things happened in, with the reasoning behind each choice, so the same workflow can be replayed for future kits or other brands.

## Inputs

Three things were available at the start; nothing else was assumed.

| Input | What it provided |
|---|---|
| **Figma Token Library** — *Fabric Theming Variables 1.0* (`yl7oauvHXCR3p6xRvr38Q7`) | All raw and semantic design tokens for every brand mode. Filtered to the `Gap 1.0.0` mode for this kit. |
| **Figma Component Library** — *Fabric Web Components 2.0* (`rNmDPf06cWCAZtkFDpjBFg`) | Auto-layout component frames covering atoms, components, and templates. |
| **Figma MCP server** | Tool surface for reading Figma data: `get_variable_defs`, `get_design_context`, `get_screenshot`, `search_design_system`, `use_figma`. |

The target output spec was Figma's [Make kit guidelines documentation](https://developers.figma.com/docs/code/write-design-system-guidelines/), which dictates the `guidelines/` folder layout (`overview.md`, `setup.md`, `foundations/`, `components/`, `composition/`).

## The plan, in execution order

### Phase 0 — Scaffold the package

Set up an empty Vite + React + TypeScript library project at `/Users/egrab/customers/gap/kit`, with:

- `package.json` declaring `@stoovles/gap-kit`, ESM build, and `react`/`react-dom` as peer deps
- `vite.config.ts` configured for `lib` mode with `vite-plugin-dts` for `.d.ts` rollup
- `tsconfig.json` with `strict: true` and `declarationDir: dist`
- A `preview/` Vite sandbox for visual smoke-testing components during build-out
- Empty `src/components/`, `src/styles/`, and `guidelines/` folders ready to populate

### Phase 1 — Extract tokens (the foundation under everything)

The token library was processed **before any component or guideline work began**. This was deliberate: every later step references tokens by name, so they had to exist first.

Steps:

1. Used the Figma MCP to read variable definitions from the *Fabric Theming Variables 1.0* file
2. Filtered to the `Gap 1.0.0` mode within the *Branded Toolkit* collection
3. Resolved aliasing chains (Branded → Universal Toolkit → Foundational primitives) so each output token had a concrete value
4. Emitted `src/styles/tokens.css` — ~993 CSS custom properties on `:root`, organized into typography, color (type/background/border/fill/icon/brand/gray/status), spacing (branded + UTK + foundational), borders, shadows, and component-scoped tokens
5. Annotated the file header with the source file key, collection list, and Gap 1.0.0 brand identity summary

After this phase, `tokens.css` was treated as immutable scaffolding — every component CSS file authored later read from it via `var(--token, fallback)` and never invented one-off values.

### Phase 2 — Build atoms, then components, then templates (one Figma frame at a time)

This was the longest phase. For each entry in the component library, the same micro-workflow was repeated:

1. **Receive a Figma frame URL** for the component (e.g. `figma.com/design/rNmDPf06cWCAZtkFDpjBFg/...?node-id=2751-22318` for Buttons)
2. **Pull design context** via Figma MCP `get_design_context` — auto-layout structure, fills, strokes, typography, variants, screenshot
3. **Author three sibling artifacts:**
   - `src/components/<Component>.tsx` — typed React component with sensible defaults so a bare `<Component />` renders something on-brand
   - `src/styles/<component>.css` — scoped styles using `gap-` class prefixes and tokens (with the Figma frame's literal value as the `var()` fallback)
   - `guidelines/components/<component>.md` — usage doc with props table, visual reference notes, examples, and tips
4. **Wire it up** — add the new `@import` line to `src/styles.css` (in the appropriate Atoms / Components / Templates block) and re-export from `src/index.ts`
5. **Smoke-test** in the `preview/` sandbox

The library was tackled in three tiers, matching [Atomic Design](https://atomicdesign.bradfrost.com/) and the import order in `styles.css`:

**Atoms** — Icon, GapLogo, Button, Checkbox, Chip, Divider, Handle, Link, Price, Radio, Switch, BopisSwitch, TextInput

**Components** — Accordion, Breadcrumb, Dropdown, Notification, Pagination, Popover, SelectorSwatch, Selector, Fulfillment, RangeSlider/PriceFilter, Tabs

**Templates** — GlobalHeader, GlobalFooter, SearchInput, ProductCard, HamburgerNav, MegaNav, FilterSort

### Phase 3 — Decide what *not* to build

Before tackling the largest templates, the available templates were inventoried (~19 in the Figma library) and a build/skip/compose decision was made for each:

- **Build** as components — high-frequency UI chrome with rigid structure (GlobalHeader, GlobalFooter, MegaNav, HamburgerNav, ProductCard, SearchInput, FilterSort)
- **Compose** in Figma Make from existing atoms — patterns whose value comes from layout choices, not encapsulation (Buy Box, Recommendations, Product Gallery)
- **Skip** — niche templates unlikely to appear in prompted prototypes

For the *Compose* set, no component or CSS file was produced. Instead, page-level recipes were written to `guidelines/composition/` describing the assembly order, spacing, and which atoms participate. This keeps Make flexible at prompt time instead of locking it into a specific layout.

### Phase 4 — Back-fill foundations and overview docs

After the component build-out, an audit against the Figma Make kit guidelines spec showed the project was missing the top-level documentation files. They were authored in a single closing pass, drawing on:

1. The already-extracted `tokens.css` — primary source for *what* exists
2. The Figma variable collections — informed *how* to group tokens (color, spacing, typography, borders, iconography)
3. The completed component CSS files — surfaced *which* tokens are used most, which informed the "Dominant / Common / Sparse" frequency labels in `foundations/color.md`
4. The Figma Make spec — dictated which files to write and their structure

Files produced in this phase:

- `guidelines/overview.md` — brand identity, package contents, reading order, default page structure
- `guidelines/setup.md` — install, CSS import, build configuration
- `guidelines/components/overview.md` — full catalog with alt-names so Make can route from synonyms ("toggle" → Switch, "tag" → Chip)
- `guidelines/foundations/color.md`, `typography.md`, `spacing.md`, `borders.md`, `iconography.md`

Writing foundations *after* components is unconventional, but it works because tokens were locked in Phase 1. The foundations docs describe a system that already exists in code; they don't try to define one from scratch.

### Phase 5 — Tone pass

A final sweep softened the language across all guidelines files. Restrictive phrasing (`MUST`, `NEVER`, `Do NOT`) was rewritten to instructive/positive guidance — Figma Make responds better to "*Use the `Selector` for size pickers*" than "*NEVER use raw `<select>`*". This pass touched every file in `guidelines/` but changed no code.

## Build & ship pipeline

Independent of the authoring workflow above, the package's runtime build is two steps:

1. `vite build` — bundles `src/index.ts` to `dist/index.js` (ESM) and rolls all `.d.ts` files into `dist/index.d.ts` via `vite-plugin-dts`
2. `node scripts/bundle-css.mjs` — recursively inlines the `@import` barrel from `src/styles.css` into a single `dist/styles.css`

`package.json` `files: ["dist"]` then ships only the built output to npm.

## Lessons that informed the order

- **Tokens before everything else.** If component CSS is authored before tokens are stable, drift is inevitable and back-filling is painful. Locking `tokens.css` in Phase 1 made every later step token-driven by default.
- **One component at a time, with a screenshot loop.** Translating a Figma frame into clean React + CSS is high-fidelity work; batching multiple components per turn invites mistakes. The per-component micro-workflow (frame → context → 3 artifacts → wire up → smoke test) is slow but accurate.
- **Decide compose vs encapsulate explicitly.** Not every Figma template should become a React component. Writing a composition guideline is often more valuable to Figma Make than locking layout into a fixed template.
- **Foundations docs are downstream of token usage.** Writing them last let them describe real patterns instead of speculating.
- **Tone matters for AI-consumed docs.** The same content reads very differently to Make depending on whether it's framed as restrictions or guidance.

## Replaying this for another brand

To produce a new MakeKit using the same workflow:

1. Identify the brand's mode within the token library and its component library file
2. Run Phase 1 — extract tokens for the new mode into a fresh `tokens.css`
3. Run Phase 2 — for each component frame in the brand's component library, generate `.tsx` + `.css` + `components/*.md`
4. Run Phase 3 — explicitly decide compose vs encapsulate per template
5. Run Phase 4 — author `overview.md`, `setup.md`, and `foundations/*.md` from the finalized tokens and component CSS
6. Run Phase 5 — soften tone for AI consumption

The structural choices (Atomic Design tiers, `gap-`-prefixed classes, token-driven values, single-import CSS) are reusable; the brand-specific values come entirely from the Figma libraries.
