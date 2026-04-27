# Icon

## When to use

The `Icon` component provides all available iconography. Import from `@stoovles/gap-kit`.

```tsx
import { Icon } from '@stoovles/gap-kit'
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `name` | `IconName` | required | Icon identifier (see catalog below) |
| `size` | `12 \| 16 \| 24 \| 32` | `16` | Pixel size of the icon |
| `color` | `"dark" \| "light"` | `"dark"` | Dark renders in `--color-icon-default` (#000), Light renders in `--color-icon-inverse` (#fff) |
| `className` | `string` | — | Additional CSS class |
| `aria-label` | `string` | — | Accessible label; when set, icon has `role="img"` |

## Icon catalog

### Navigation

| Name | Purpose | Common sizes |
|---|---|---|
| `chevron-left` | Navigate back, collapse | 12, 16 |
| `chevron-right` | Navigate forward, expand | 12, 16 |
| `chevron-down` | Expand dropdown, accordion | 12, 16 |
| `chevron-up` | Collapse dropdown, accordion | 12, 16 |
| `menu` | Hamburger menu toggle | 16, 24 |
| `x` | Close, dismiss, remove | 12, 16, 24 |

### Actions

| Name | Purpose | Common sizes |
|---|---|---|
| `search` | Search trigger or input icon | 16, 24 |
| `filter` | Filter controls toggle | 16 |
| `bag` | Shopping bag | 16, 24 |
| `profile` | User account | 16, 24 |
| `quickadd` | Add to bag (bag + plus) | 16, 24 |

### Status & feedback

| Name | Purpose | Common sizes |
|---|---|---|
| `checkmark-filled` | Confirmed, completed (solid circle) | 12, 16 |
| `checkmark-outlined` | Selected, checked (stroke only) | 12, 16 |
| `alert-circle` | Warning or error (solid circle) | 16 |
| `info-circle` | Informational (solid circle) | 16 |
| `info` | Informational (outlined circle) | 12, 16, 24 |
| `loader` | Loading animation dots | 16, 24 |

### Media

| Name | Purpose | Common sizes |
|---|---|---|
| `play` | Play video/audio | 12, 16 |
| `pause` | Pause video/audio | 12, 16 |
| `volume-on` | Audio on/unmuted | 16 |
| `volume-off` | Audio off/muted | 16 |
| `star-filled` | Full rating star | 16 |
| `star-half` | Half rating star | 16 |
| `star-empty` | Empty rating star | 16 |

### Content

| Name | Purpose | Common sizes |
|---|---|---|
| `fire` | Trending, hot | 16 |
| `show` | Eye/visibility toggle | 16 |
| `email-outlined` | Email, contact | 16 |
| `location-outlined` | Store locator (outlined) | 16 |
| `location-filled` | Current location (solid) | 16 |
| `phone` | Phone, call | 16 |
| `swatch` | Color swatch | 16 |

## Size decision tree

```
Which icon size should I use?

├─ Inline with small text (captions, badges)?
│  └─ 12
│
├─ Standard UI element (buttons, inputs, cards)?
│  └─ 16 (default)
│
├─ Prominent action (header icons, primary actions)?
│  └─ 24
│
└─ Social media badge or large display?
   └─ 32
```

## Color decision tree

```
Which icon color should I use?

├─ On a light background (white, gray, brand-tertiary)?
│  └─ color="dark" (default)
│
└─ On a dark background (black, brand fill, dark overlay)?
   └─ color="light"
```

## Examples

```tsx
{/* Standard navigation chevron */}
<Icon name="chevron-right" size={16} />

{/* Search icon in header (on dark background) */}
<Icon name="search" size={24} color="light" />

{/* Rating stars */}
<div style={{ display: 'flex', gap: '2px' }}>
  <Icon name="star-filled" size={16} />
  <Icon name="star-filled" size={16} />
  <Icon name="star-filled" size={16} />
  <Icon name="star-half" size={16} />
  <Icon name="star-empty" size={16} />
</div>

{/* Close button with accessible label */}
<button>
  <Icon name="x" size={24} aria-label="Close dialog" />
</button>

{/* Bag icon with count */}
<div style={{ position: 'relative' }}>
  <Icon name="bag" size={24} color="light" />
  <span className="bag-count">3</span>
</div>
```

## Tips

- Use the `name` prop with an icon name from the catalog above
- Default size is 16 — only change when a larger or smaller icon is specifically needed
- `color="light"` is designed for dark backgrounds; on light surfaces, use the default or a dark color
- For clickable icons, wrap in a `<button>` element and add `aria-label` to the Icon
- Icons inherit the container's alignment — use flexbox to center if needed
- Use the `color` prop to tint icons — it's simpler than custom fill/stroke via className
- Star rating always uses exactly 5 icons: a combination of `star-filled`, `star-half`, and `star-empty`
