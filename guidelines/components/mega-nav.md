# Mega Navigation

Desktop horizontal navigation bar with hover-triggered category dropdown panels. Contains utility links (top-right), a logo, department links, and an inline search input.

## Usage

```jsx
import { MegaNav, SearchInput, GapLogo } from "@stoovles/gap-kit";

<MegaNav
  logo={<GapLogo width={60} />}
  onLogoClick={() => navigate("/")}
  utilityLinks={[
    { label: "Find a Store", href: "/stores" },
    { label: "Rewards", href: "/rewards" },
    { label: "Gift Card", href: "/gift-cards" },
  ]}
  departments={[
    {
      label: "Women",
      href: "/women",
      categories: [
        {
          title: "Clothing",
          links: [
            { label: "Tops", href: "/women/tops" },
            { label: "Dresses", href: "/women/dresses" },
            { label: "Jeans", href: "/women/jeans" },
          ],
        },
        {
          title: "Accessories",
          links: [
            { label: "Bags", href: "/women/bags" },
            { label: "Shoes", href: "/women/shoes" },
          ],
        },
      ],
      marketingImages: [
        {
          imageUrl: "/promo-women.jpg",
          label: "Spring collection",
          href: "/women/spring",
        },
      ],
    },
    { label: "Men", href: "/men" },
    { label: "Today's Deals!", href: "/deals", sale: true },
  ]}
  searchSlot={<SearchInput onSubmit={(q) => search(q)} />}
/>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `logo` | `ReactNode` | — | Logo element (e.g. `<GapLogo />`) |
| `onLogoClick` | `() => void` | — | Callback when logo is clicked |
| `departments` | `MegaNavDepartment[]` | **required** | Department links |
| `utilityLinks` | `{ label, href }[]` | `[]` | Top-right utility links |
| `searchSlot` | `ReactNode` | — | Search input slot |

### MegaNavDepartment

| Field | Type | Description |
|-------|------|-------------|
| `label` | `string` | Display text |
| `href` | `string` | Link URL |
| `sale` | `boolean` | Renders in sale red |
| `categories` | `MegaNavCategory[]` | Dropdown category columns |
| `marketingImages` | `MegaNavMarketingImage[]` | Promo images in dropdown |

### MegaNavCategory

| Field | Type | Description |
|-------|------|-------------|
| `title` | `string` | Category header |
| `links` | `{ label, href }[]` | Sub-category links |

### MegaNavMarketingImage

| Field | Type | Description |
|-------|------|-------------|
| `imageUrl` | `string` | Promotional image |
| `label` | `string` | Link text below image |
| `href` | `string` | Link destination |

## Visual reference

- **Utility links:** 14px accent color, slash-separated, aligned right
- **Nav bar:** Logo left, department links centered (32px gap), search right
- **Department links:** 16px, accent color; sale items in red
- **Dropdown:** Full-width white panel with shadow; up to 5 category columns (208px max each) + 2 marketing image columns (208px)
- **Category headers:** 16px primary; links: 12px secondary gray, 4px vertical padding
- **Marketing images:** 87:122 aspect ratio with underlined link below

## Tips

- The dropdown appears on hover over a department link and dismisses on mouse-leave.
- Departments without `categories` link directly without a dropdown
- Use the `searchSlot` to pass an existing `SearchInput` component.
- The `sale` flag should be reserved for one or two department links maximum.
