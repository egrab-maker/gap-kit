# Typography Tokens

## Font family

Gap 1.0.0 uses a single font family for all UI text:

| Token | Value | Usage |
|---|---|---|
| `--font-family-base` | `"Gap Sans", sans-serif` | All body, label, input, and button text |
| `--font-family-display` | `"Gap Sans", sans-serif` | Headlines and display text (same family) |

These are the standard font families for all Gap UI text.

## Font weights

Gap 1.0.0 uses a single weight for nearly all text:

| Token | Value | Usage |
|---|---|---|
| `--font-weight-base` | `400` | All standard UI text |
| `--font-weight-base-heavier` | `400` | Emphasis within base text (same as base in Gap) |
| `--font-weight-display` | `400` | Display / headline text |
| `--font-weight-display-heavier` | `400` | Emphasis within display text |

All four weight tokens resolve to 400 in Gap 1.0.0. The single-weight approach is a defining characteristic of the brand's clean, uniform typography.

## Font size scale

Semantic size steps from -2 through 8:

| Token | Value | Common usage |
|---|---|---|
| `--font-size--2` | `10px` | Captions, fine print, badge text |
| `--font-size--1` | `12px` | Subheads, helper text |
| `--font-size-0` | `16px` | Body text, buttons, inputs, labels |
| `--font-size-1` | `18px` | — |
| `--font-size-2` | `20px` | Small titles, hamburger nav titles |
| `--font-size-3` | `24px` | Medium titles, subheads |
| `--font-size-4` | `32px` | Headlines (mobile) |
| `--font-size-5` | `40px` | Large headlines |
| `--font-size-6` | `60px` | Display headlines (desktop) |
| `--font-size-7` | `90px` | — |
| `--font-size-8` | `120px` | — |

The dominant text size is `16px` (`--font-size-0`). Most UI components use this size for labels, buttons, inputs, and links.

## Letter spacing scale

| Token | Value | Usage |
|---|---|---|
| `--font-letter-spacing--2` | `0.2px` | Captions (10px) |
| `--font-letter-spacing--1` | `0.24px` | Subheads (12px) |
| `--font-letter-spacing-0` | `0.32px` | Body text, buttons (16px) |
| `--font-letter-spacing-1` | `0.36px` | 18px text |
| `--font-letter-spacing-2` | `0.2px` | 20px text |
| `--font-letter-spacing-3` through `--font-letter-spacing-5` | `0px` | 24px–40px text |
| `--font-letter-spacing-6` | `-1.2px` | 60px display headlines |

## Text presets

Component-specific text presets bundle size, weight, and spacing together. Use these instead of assembling individual tokens:

| Preset | Size | Weight | Spacing | Usage |
|---|---|---|---|---|
| `--text-button-*` | 16px | 400 | 0.32px | Button labels |
| `--text-caption-*` | 10px | 400 | — | Caption text |
| `--text-header-*` | 16px | 400 | 0.32px | Section headers |
| `--text-subhead-*` | 12px | — | 0.24px | Subheadings, helper text |
| `--text-title-small-*` | 20px | — | 0.2px | Small titles |
| `--text-title-medium-*` | 24px | — | — | Medium titles |
| `--text-link-regular-*` | 16px | 400 | — | Regular links |
| `--text-card-*` | 16px | — | 0.32px | Card titles |
| `--text-dialog-header-*` | 16px | — | 0.32px | Dialog / drawer headers |

## Content typography (responsive)

For marketing / content blocks, use responsive tokens with desktop and mobile variants:

| Style | Desktop | Mobile |
|---|---|---|
| Headline | 60px / -1.2px spacing | 32px / 0px spacing |
| Subhead | 24px / 0px spacing | 20px / 0.2px spacing |
| Eyebrow | 24px / 0px spacing | 18px / 0.2px spacing |
| Copy | 14px / 0px spacing | 14px / 0px spacing |

Access these via `--content-{style}-{viewport}-{property}` tokens (e.g. `--content-headline-desktop-font-size`).

## Decision tree

```
What text element are you styling?

├─ Page or section headline?
│  ├─ Marketing / hero content → --content-headline-* (responsive)
│  └─ UI section header → --text-header-* (16px)
│
├─ Button label?
│  └─ --text-button-* (16px, weight 400)
│
├─ Form label or input text?
│  └─ --text-input-search-* or --font-size-0 (16px)
│
├─ Helper text or subtitle?
│  └─ --text-subhead-* (12px)
│
├─ Caption or fine print?
│  └─ --text-caption-* (10px)
│
└─ Link text?
   └─ --text-link-regular-* (16px)
```

## Tips

- Use `"Gap Sans"` via the font family tokens for brand consistency
- Gap's single-weight (400) approach keeps the typography uniform — emphasis comes from size and color, not weight
- Component-specific text presets (e.g. `--text-button-font-size`) bundle the right size + spacing together and are the easiest way to stay on-brand
- Letter spacing is paired with font size — positive tracking at small sizes, negative at display sizes
