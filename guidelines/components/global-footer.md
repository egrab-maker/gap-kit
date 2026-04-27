# Global Footer

The site-wide footer containing promotional blocks (email sign-up, rewards credit card, app download), navigation columns, social links, and legal text.

## Usage

```jsx
import { GlobalFooter } from "@stoovles/gap-kit";

<GlobalFooter />
```

All sections ship with Gap-branded defaults, so a bare `<GlobalFooter />` renders a fully populated footer.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `blocks` | `FooterBlock[]` | Email, Credit Card, App | Top-row promotional blocks |
| `navColumns` | `FooterNavColumn[]` | Customer Support, Rewards, About Us, Find Us | Navigation link columns |
| `socialLinks` | `SocialLink[]` | TikTok, Instagram, YouTube, Spotify | Social icons below the last nav column |
| `legalLines` | `(string \| ReactNode)[]` | Gap Inc. legal boilerplate | Bottom legal text lines |

### FooterBlock

| Field | Type | Description |
|-------|------|-------------|
| `title` | `string` | Block heading |
| `content` | `ReactNode` | Free-form block body (email form, links, copy, etc.) |

### FooterNavColumn

| Field | Type | Description |
|-------|------|-------------|
| `title` | `string` | Column heading |
| `links` | `{ label, href }[]` | List of footer links |

### SocialLink

| Field | Type | Description |
|-------|------|-------------|
| `label` | `string` | Accessible name |
| `href` | `string` | Link URL |
| `icon` | `ReactNode` | 32×32 SVG icon |

## Visual reference

- **Background:** White (`--global-footer-background`)
- **Top blocks:** 3-column layout with border-right dividers, 18px bold titles
- **Nav columns:** 4-column row, 16px bold headers, 16px secondary gray links
- **Social icons:** 32×32px dark circular icons (TikTok, Instagram, YouTube, Spotify)
- **Legal text:** 12px body, pipe-separated items across two lines

## Examples

Override just the nav columns:

```jsx
<GlobalFooter
  navColumns={[
    { title: "Help", links: [{ label: "FAQ", href: "/faq" }] },
    { title: "About", links: [{ label: "Careers", href: "/careers" }] },
  ]}
/>
```

## Tips

- Always render at the bottom of every page layout.
- The footer is full-width; inner content is constrained to 1264px.
- The legal section is typically included in all page layouts
