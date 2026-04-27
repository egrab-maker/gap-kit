# Border & Shadow Tokens

## Border radius

Gap 1.0.0 is defined by sharp, square corners:

| Token | Value | Usage |
|---|---|---|
| `--border-radius-hard` | `0px` | Default — all buttons, inputs, cards, selectors |
| `--border-radius-curved` | `16px` | Reserved — not used in standard UI |
| `--border-radius-round` | `999px` | Pills: switch tracks, handles |
| `--border-radius-curved-s` | `0px` | Small curved (resolves to 0 in Gap) |
| `--border-radius-curved-m` | `0px` | Medium curved (resolves to 0 in Gap) |
| `--border-radius-curved-l` | `0px` | Large curved (resolves to 0 in Gap) |

All "curved" variants resolve to 0px in Gap 1.0.0. The only round elements are switch tracks and handles, which use `--border-radius-round` (999px).

## Border width

| Token | Value | Usage |
|---|---|---|
| `--border-width-1` | `1px` | Default borders |
| `--border-width-2` | `2px` | Selected / active states, heavy separators |
| `--border-width-2-focus` | `2px` | Focus ring width |

## Shadows

| Token | Value | Usage |
|---|---|---|
| `--shadow-high` | `2px 4px 8px rgba(0,0,0,0.08)` | Elevated elements: dropdowns, popovers |
| `--shadow-medium` | `2px 3px 3px rgba(0,0,0,0.3)` | Moderate elevation |
| `--shadow-low` | `1px 1px 2px rgba(0,0,0,0.3)` | Subtle elevation |
| `--shadow-pagination` | `0px 2px 6px rgba(0,0,0,0.1)` | Pagination controls |

## Decision tree

```
What border style do you need?

├─ Button, input, card, selector?
│  └─ border-radius: 0px (--border-radius-hard)
│     with --border-width-1 or --border-width-2
│
├─ Switch track or handle?
│  └─ border-radius: 999px (--border-radius-round)
│
├─ Selected / active state emphasis?
│  └─ --border-width-2 (2px)
│
├─ Dropdown or popover floating above content?
│  └─ box-shadow: var(--shadow-high)
│
└─ Focus ring?
   └─ --border-width-2-focus (2px) with --color-border-accent
```

## Tips

- Gap's sharp-corner identity means most elements use 0px radius — round elements are limited to switch tracks and handles
- `--border-width-2` on selected/active states helps reinforce the state change visually
- Shadows work well on floating elements (dropdowns, popovers, tooltips) to create depth
- `--color-border-accent` (`#031ba1`) pairs with focus and active states; `--color-border-default` (`#595959`) for resting states
