# Spacing Tokens

## Spacing philosophy

Gap 1.0.0 uses a three-tier spacing system:

1. **Branded scale** — simple named steps for common component spacing
2. **Universal Toolkit (UTK) scale** — granular semantic steps for component internals
3. **Foundational primitives** — raw numeric steps for edge cases

Prefer the branded and UTK scales. Only use foundational primitives when a component token specifically references them.

## Branded scale

| Token | Value | Usage |
|---|---|---|
| `--spacing-xs` | `4px` | Tight gaps between small inline elements |
| `--spacing-s` | `8px` | Default intra-component gap |
| `--spacing-m` | `16px` | Section padding, form field spacing |
| `--spacing-l` | `24px` | Major section spacing |

## Universal Toolkit (UTK) scale

| Token | Value | Usage |
|---|---|---|
| `--spacing-4xs` | `0px` | No spacing |
| `--spacing-3xs` | `2px` | Micro nudge |
| `--spacing-2xs` | `4px` | Icon-to-label gap, badge padding |
| `--spacing-utk-xs` | `6px` | Compact tag padding |
| `--spacing-utk-s` | `8px` | Chip padding, small card gaps |
| `--spacing-utk-m` | `12px` | Medium intra-component spacing |
| `--spacing-utk-l` | `16px` | Standard component padding |
| `--spacing-xl` | `24px` | Large component padding, section spacing |
| `--spacing-2xl` | `32px` | Major layout gaps |
| `--spacing-3xl` | `48px` | Page section dividers |
| `--spacing-4xl` | `64px` | Hero and content block spacing |

## Decision tree

```
How much space do you need?

├─ Tiny gap between icon and label (2–4px)?
│  └─ --spacing-2xs (4px) or --spacing-3xs (2px)
│
├─ Default gap inside a component (8px)?
│  └─ --spacing-utk-s (8px)
│
├─ Padding within a card or form field (12–16px)?
│  └─ --spacing-utk-m (12px) or --spacing-utk-l (16px)
│
├─ Gap between sections or major elements (24px)?
│  └─ --spacing-xl (24px)
│
├─ Large layout spacing (32–48px)?
│  └─ --spacing-2xl (32px) or --spacing-3xl (48px)
│
└─ Page-level hero or content block spacing (64px)?
   └─ --spacing-4xl (64px)
```

## Screen sizes

| Token | Value | Usage |
|---|---|---|
| `--screen-max` | `1920px` | Maximum content width |
| `--screen-min` | `390px` | Minimum supported viewport |

## Tips

- Prefer the branded scale (`--spacing-xs` through `--spacing-l`) for simple layouts
- Use the UTK scale (`--spacing-utk-*`) for component internals and precise control
- The foundational primitives (`--spacing-0` through `--spacing-1000`) are available for edge cases
- `gap` on flex/grid layouts tends to produce cleaner results than margin
