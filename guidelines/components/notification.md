# Notification

## When to use

Use the `Notification` component to display contextual messages — informational updates, warnings, success confirmations, or error alerts. Available in three layout variants depending on prominence.

```tsx
import { Notification } from '@stoovles/gap-kit'
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `type` | `"info" \| "warning" \| "success" \| "error"` | `"info"` | Controls background color, icon, and semantics |
| `variant` | `"banner" \| "inline" \| "bare"` | `"banner"` | Layout size — banner is full, inline is compact, bare is text-only |
| `children` | `ReactNode` | — | Message content |
| `showIcon` | `boolean` | `true` | Whether to render the type icon (not shown in `bare` variant) |
| `onDismiss` | `() => void` | — | If provided, shows a close (X) button — only in `banner` variant |
| `className` | `string` | — | Additional CSS class |

## Visual reference

### Type backgrounds

| Type | Background | Icon color | Text color |
|---|---|---|---|
| `info` | Transparent | Primary (#000) | Primary |
| `warning` | Light yellow (`--color-background-warning`) | Amber (`--color-type-warning`) | Primary |
| `success` | Light green (`--color-background-success`) | Green (`--color-type-success`) | Primary |
| `error` | Light red (`--color-background-error`) | Red (`--color-type-error`) | Primary |

### Variant layouts

| Variant | Padding | Gap | Close button | Icon |
|---|---|---|---|---|
| `banner` | 16px | 16px | Yes (if `onDismiss`) | Yes |
| `inline` | 8px | 8px | No | Yes |
| `bare` | 8px | 0 | No | No |

### Bare text color overrides

| Type | Text color |
|---|---|
| `error` | Red (`--color-type-error`) |
| `success` | Green (`--color-type-success`) |
| `info` / `warning` | Primary (#000) |

## Sizing

- Icon: 16 × 16px, inline SVG
- Font: Gap Sans, 10px (`--text-caption-font-size`), weight 400, letter-spacing 0.2px
- Close button: 16 × 16px

## Examples

```tsx
{/* Info banner with dismiss */}
<Notification type="info" onDismiss={() => setShow(false)}>
  Your order has been updated. Check your email for details.
</Notification>

{/* Warning banner */}
<Notification type="warning" onDismiss={() => {}}>
  Please re-enter your credit card security code (CVV) to continue.
</Notification>

{/* Success banner */}
<Notification type="success" onDismiss={() => {}}>
  Your payment was processed successfully.
</Notification>

{/* Error banner */}
<Notification type="error" onDismiss={() => {}}>
  We couldn't process your request. Please try again.
</Notification>

{/* Inline compact notification */}
<Notification type="success" variant="inline">
  Item added to bag.
</Notification>

{/* Bare text-only (e.g. under a form field) */}
<Notification type="error" variant="bare">
  Please enter a valid email address.
</Notification>
```

## Tips

- Use `banner` for page-level or section-level messages that need attention
- Use `inline` for compact contextual feedback within a flow (e.g. below a form section)
- Use `bare` for minimal text-only messages (e.g. field-level validation summaries)
- The `error` type renders with `role="alert"` for screen reader announcement; all others use `role="status"`
- Provide `onDismiss` only when the user should be able to close the message
- Notifications are designed for transient messages that can be dismissed
- Keep message text concise and actionable
