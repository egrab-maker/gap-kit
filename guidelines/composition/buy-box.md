# Buy Box

The Buy Box is the core purchase area on a Product Detail Page (PDP). It is **not** a single component — it is a composition of existing atoms and components arranged in a specific vertical layout.

## Structure

Build a Buy Box by stacking the following components top-to-bottom:

1. **Breadcrumb** — navigation context (e.g. "Women / Jeans / Slim Fit")
2. **Product Name** — plain text styled with `--text-header-font-size` (16px) and `--font-weight-base-heavier`
3. **Price** — use the `Price` component to show original, sale, and discount pricing
4. **Notification** (optional) — inline variant for promotional messaging (e.g. "Extra 40% off with code SAVE40")
5. **SelectorSwatch + SwatchGrid** — color selection with swatches; show the selected color label
6. **SelectorGroup + Selector** — size selection pills with a "Size Guide" link
7. **Fulfillment** — shipping/pickup tiles for delivery options
8. **Button (primary)** — "Add to Bag" full-width CTA
9. **BopisSwitch** — buy online, pick up in store toggle with store info
10. **Accordion** — collapsible sections for Product Details, Fit & Sizing, Shipping & Returns

## Example

```jsx
import {
  Breadcrumb,
  Price,
  Notification,
  SelectorSwatch,
  SwatchGrid,
  SelectorGroup,
  Selector,
  FulfillmentTile,
  Fulfillment,
  Button,
  BopisSwitch,
  Accordion,
  AccordionItem,
} from "@stoovles/gap-kit";

function BuyBox() {
  return (
    <div style={{ maxWidth: 400, display: "flex", flexDirection: "column", gap: 16 }}>
      <Breadcrumb items={[
        { label: "Women", href: "/women" },
        { label: "Jeans", href: "/women/jeans" },
        { label: "Slim Fit", href: "/women/jeans/slim" },
      ]} />

      <h1 className="gap-buy-box-name">Mid Rise Vintage Slim Jeans</h1>

      <Price
        original="$79.95"
        sale="$49.99"
        discount="38% off"
      />

      <Notification type="info" variant="inline">
        Extra 40% off with code SAVE40
      </Notification>

      <SelectorGroup label="Color" selectedLabel="Dark Wash">
        <SwatchGrid>
          <SelectorSwatch color="#2C3E50" label="Dark Wash" active />
          <SelectorSwatch color="#8BA3C7" label="Light Wash" />
          <SelectorSwatch color="#1A1A1A" label="Black" />
        </SwatchGrid>
      </SelectorGroup>

      <SelectorGroup label="Size" selectedLabel="8">
        <Selector options={[
          { label: "4", value: "4" },
          { label: "6", value: "6" },
          { label: "8", value: "8" },
          { label: "10", value: "10" },
          { label: "12", value: "12", unavailable: true },
        ]} value="8" />
      </SelectorGroup>

      <Fulfillment>
        <FulfillmentTile
          title="Shipping"
          availability="In Stock"
          selected
        >
          Free on orders $50+
        </FulfillmentTile>
        <FulfillmentTile
          title="Pick Up"
          availability="Available nearby"
        >
          Ready in 2 hours
        </FulfillmentTile>
      </Fulfillment>

      <Button variant="primary" fullWidth>Add to Bag</Button>

      <BopisSwitch
        storeLabel="Union Square"
        storeSubtext="0.3 mi"
        availability="In Stock - Few Left"
      />

      <Accordion>
        <AccordionItem title="Product Details">
          <p>Mid rise. Slim through hip and thigh. Premium stretch denim.</p>
        </AccordionItem>
        <AccordionItem title="Fit & Sizing">
          <p>Model is 5'10" and wearing a size 8.</p>
        </AccordionItem>
        <AccordionItem title="Shipping & Returns">
          <p>Free shipping on $50+. Free returns within 30 days.</p>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
```

## Layout guidelines

- The Buy Box should be placed to the **right** of the product image gallery on desktop, or **below** on mobile.
- Maximum width: ~400px on desktop; full-width on mobile.
- Use consistent 16px vertical spacing between sections.
- The "Add to Bag" button should always be the most prominent element.
- Promotional notifications should appear above the color selector.
- Accordion sections at the bottom should default to collapsed.

## Tips

- The Buy Box is a composition pattern built from existing atoms and components — combine them to match the specific PDP layout.
- Ensure the `SelectorGroup` label shows the currently selected value (e.g. "Color: Dark Wash").
- Size pills with `unavailable: true` get the diagonal slash treatment.
- Use the `Fulfillment` component for ship/pickup options, not radio buttons.
