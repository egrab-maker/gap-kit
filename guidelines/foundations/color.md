# Color Tokens

## Palette overview

Gap 1.0.0 uses a primarily monochrome palette — black type on white surfaces — with deep blue (`#031ba1`) as the single accent color. The UI is 90%+ neutral. Brand color appears only in links, active states, and focus indicators.

| Role | Token | Value | Frequency |
|---|---|---|---|
| Primary text | `--color-type-primary` | `#000000` | Dominant |
| Secondary text | `--color-type-secondary` | `#757575` | Common |
| Link / accent | `--color-type-link` | `#031ba1` | Sparse |
| Default background | `--color-background-default` | `#ffffff` | Dominant |
| Subtle background | `--color-background-subtle` | `#ededed` | Common |
| Brand accent | `--color-brand` | `#031ba1` | Sparse |

## Naming pattern

Tokens follow the pattern: `--color-{category}-{role}`

| Category | Purpose | Examples |
|---|---|---|
| `type-*` | Text color | `--color-type-primary`, `--color-type-sale` |
| `background-*` | Surface backgrounds | `--color-background-default`, `--color-background-error` |
| `border-*` | Stroke / outline | `--color-border-default`, `--color-border-accent` |
| `fill-*` | Interactive fills | `--color-fill-accent`, `--color-fill-action` |
| `icon-*` | Icon tints | `--color-icon-default`, `--color-icon-error` |
| `brand-*` | Brand identity | `--color-brand`, `--color-brand-secondary` |
| `gray-*` | Neutral scale | `--color-gray-1` through `--color-gray-5` (semantic) |

## Text color decision tree

```
What text are you styling?

├─ Primary content users must read?
│  └─ --color-type-primary (#000000)
│
├─ Supporting / secondary information?
│  └─ --color-type-secondary (#757575)
│
├─ Interactive link text?
│  └─ --color-type-link (#031ba1)
│
├─ Disabled state?
│  └─ --color-type-disabled (#cccccc)
│
├─ Text on a dark background (inverse)?
│  └─ --color-type-inverse (#ffffff)
│
├─ Sale / markdown price?
│  └─ --color-type-sale (#e10000)
│
├─ Error message?
│  └─ --color-type-error (#d00000)
│
└─ Success message?
   └─ --color-type-success (#13560e)
```

## Background color decision tree

```
What surface are you styling?

├─ Default page / card background?
│  └─ --color-background-default (#ffffff)
│
├─ Subtle / muted region?
│  └─ --color-background-subtle (#ededed)
│
├─ Dark surface (header bar, overlay)?
│  └─ --color-background-dark (#000000)
│
├─ Semi-transparent overlay / scrim?
│  └─ --color-background-transparent-dark (rgba(29,29,29,0.3))
│
├─ Status: success?
│  └─ --color-background-success (#edf8ed)
│
├─ Status: error?
│  └─ --color-background-error (#fff9f9)
│
└─ Status: warning?
   └─ --color-background-warning (#fffbe3)
```

## Border color decision tree

```
What border are you styling?

├─ Default interactive element (input, selector)?
│  └─ --color-border-default (#595959)
│
├─ Active / selected / focused element?
│  └─ --color-border-accent (#031ba1)
│
├─ Subtle separator or disabled state?
│  └─ --color-border-subtle (#cccccc)
│
├─ Hover state?
│  └─ --color-border-hover (#000000)
│
└─ Error state?
   └─ --color-border-error (#d00000)
```

## Tips

- Prefer semantic tokens over hardcoded hex values for consistency
- Use `--color-type-*` tokens for text and `--color-fill-*` for interactive fills
- `--color-brand` (`#031ba1`) works best as a small accent — links, active states, focus indicators
- Status colors (error, warning, success) have matched sets across type, background, border, and icon categories — pick the matching category for each context
- The semantic gray scale (`--color-gray-1` through `--color-gray-5`) covers most neutral needs
