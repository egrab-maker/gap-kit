import React, { useState } from "react";

import { Icon } from "../src/components/Icon";
import { GapLogo } from "../src/components/GapLogo";
import { Button } from "../src/components/Button";
import { Checkbox, CheckboxGroup } from "../src/components/Checkbox";
import { Chip, ChipGroup } from "../src/components/Chip";
import { Divider } from "../src/components/Divider";
import { Handle } from "../src/components/Handle";
import { Link } from "../src/components/Link";
import { Price } from "../src/components/Price";
import { Radio, RadioGroup } from "../src/components/Radio";
import { Switch } from "../src/components/Switch";
import { BopisSwitch } from "../src/components/BopisSwitch";
import { TextInput } from "../src/components/TextInput";
import { Accordion, AccordionItem } from "../src/components/Accordion";
import { Breadcrumb } from "../src/components/Breadcrumb";
import { Dropdown } from "../src/components/Dropdown";
import { Notification } from "../src/components/Notification";
import { Pagination } from "../src/components/Pagination";
import { Popover } from "../src/components/Popover";
import { SelectorSwatch, SwatchGrid } from "../src/components/SelectorSwatch";
import { Selector, SelectorGroup } from "../src/components/Selector";
import { FulfillmentTile, Fulfillment } from "../src/components/Fulfillment";
import { RangeSlider, PriceFilter } from "../src/components/RangeSlider";
import { Tabs } from "../src/components/Tabs";
import { GlobalHeader } from "../src/components/GlobalHeader";
import { GlobalFooter } from "../src/components/GlobalFooter";
import { SearchInput } from "../src/components/SearchInput";
import { ProductCard } from "../src/components/ProductCard";
import { HamburgerNav } from "../src/components/HamburgerNav";
import { MegaNav } from "../src/components/MegaNav";
import { FilterControls, FilterDrawer } from "../src/components/FilterSort";

import type { IconName } from "../src/components/Icon";

function StatefulSwatchGrid({ swatches }: { swatches: { color: string; label: string }[] }) {
  const [selected, setSelected] = useState<string>(swatches[0]?.color ?? "");
  return (
    <SwatchGrid>
      {swatches.map((s) => (
        <SelectorSwatch
          key={s.color}
          color={s.color}
          label={s.label}
          active={s.color === selected}
          onClick={() => setSelected(s.color)}
        />
      ))}
    </SwatchGrid>
  );
}

const allIcons: IconName[] = [
  "alert-circle","bag","checkmark-filled","checkmark-outlined","chevron-left",
  "chevron-right","chevron-down","chevron-up","email-outlined","filter","fire",
  "info","info-circle","loader","location-filled","location-outlined","menu",
  "pause","phone","play","profile","quickadd","search","show","star-empty",
  "star-filled","star-half","swatch","volume-off","volume-on","x",
];

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} style={{ marginBottom: 64 }}>
      <h2 style={{ fontSize: 28, fontWeight: 600, marginBottom: 24, borderBottom: "2px solid #000", paddingBottom: 8 }}>
        {title}
      </h2>
      {children}
    </section>
  );
}

function Variant({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: 24 }}>
      <h3 style={{ fontSize: 14, fontWeight: 500, color: "#666", marginBottom: 12, textTransform: "uppercase", letterSpacing: 1 }}>
        {label}
      </h3>
      <div>{children}</div>
    </div>
  );
}

function Row({ gap = 12, children, align = "center", wrap = false }: { gap?: number; children: React.ReactNode; align?: string; wrap?: boolean }) {
  return (
    <div style={{ display: "flex", gap, alignItems: align as any, flexWrap: wrap ? "wrap" : "nowrap" }}>
      {children}
    </div>
  );
}

const NAV_ITEMS = [
  { id: "atoms", label: "Atoms" },
  { id: "components", label: "Components" },
  { id: "templates", label: "Templates" },
  { id: "compositions", label: "Compositions" },
];

const SECTIONS: Record<string, { id: string; label: string }[]> = {
  atoms: [
    { id: "icon", label: "Icon" },
    { id: "gap-logo", label: "Gap Logo" },
    { id: "button", label: "Button" },
    { id: "checkbox", label: "Checkbox" },
    { id: "chip", label: "Chip" },
    { id: "divider", label: "Divider" },
    { id: "handle", label: "Handle" },
    { id: "link", label: "Link" },
    { id: "price", label: "Price" },
    { id: "radio", label: "Radio" },
    { id: "switch", label: "Switch" },
    { id: "text-input", label: "Text Input" },
  ],
  components: [
    { id: "accordion", label: "Accordion" },
    { id: "bopis-switch", label: "BOPIS Switch" },
    { id: "breadcrumb", label: "Breadcrumb" },
    { id: "dropdown", label: "Dropdown" },
    { id: "fulfillment", label: "Fulfillment" },
    { id: "notification", label: "Notification" },
    { id: "pagination", label: "Pagination" },
    { id: "popover", label: "Popover" },
    { id: "range-slider", label: "Range Slider" },
    { id: "selector", label: "Selector" },
    { id: "selector-swatch", label: "Selector Swatch" },
    { id: "tabs", label: "Tabs" },
  ],
  templates: [
    { id: "global-header", label: "Global Header" },
    { id: "global-footer", label: "Global Footer" },
    { id: "search-input", label: "Search Input" },
    { id: "product-card", label: "Product Card" },
    { id: "mega-nav", label: "Mega Navigation" },
    { id: "hamburger-nav", label: "Hamburger Navigation" },
    { id: "filter-sort", label: "Filter & Sort" },
  ],
  compositions: [
    { id: "buy-box", label: "Buy Box" },
  ],
};

export default function App() {
  const [hamOpen, setHamOpen] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);
  const [filterExpandedSection, setFilterExpandedSection] = useState<number | undefined>(undefined);

  return (
    <div style={{ display: "flex", minHeight: "100vh", fontFamily: "'Gap Sans', system-ui, sans-serif" }}>
      {/* Sidebar */}
      <nav style={{
        width: 240, flexShrink: 0, borderRight: "1px solid #e0e0e0", padding: "24px 0",
        position: "sticky", top: 0, height: "100vh", overflowY: "auto", background: "#fafafa",
      }}>
        <div style={{ padding: "0 20px 20px", fontWeight: 700, fontSize: 18 }}>Gap Kit</div>
        {NAV_ITEMS.map((group) => (
          <div key={group.id} style={{ marginBottom: 16 }}>
            <div style={{ padding: "8px 20px", fontWeight: 600, fontSize: 12, textTransform: "uppercase", letterSpacing: 1.5, color: "#999" }}>
              {group.label}
            </div>
            {SECTIONS[group.id].map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                style={{ display: "block", padding: "6px 20px 6px 28px", fontSize: 14, color: "#333", textDecoration: "none" }}
              >
                {s.label}
              </a>
            ))}
          </div>
        ))}
      </nav>

      {/* Main content */}
      <main style={{ flex: 1, padding: "32px 48px", maxWidth: 1100 }}>
        <h1 style={{ fontSize: 36, fontWeight: 700, marginBottom: 8 }}>Gap Kit Component Preview</h1>
        <p style={{ fontSize: 16, color: "#666", marginBottom: 48 }}>
          Visual reference for all atoms, components, and templates — with variants.
        </p>

        {/* ==================== ATOMS ==================== */}

        <Section id="icon" title="Icon">
          <Variant label="All icons at 24px">
            <Row gap={16} wrap>
              {allIcons.map((name) => (
                <div key={name} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4, width: 64 }}>
                  <Icon name={name} size={24} />
                  <span style={{ fontSize: 9, color: "#999", textAlign: "center", wordBreak: "break-all" }}>{name}</span>
                </div>
              ))}
            </Row>
          </Variant>
          <Variant label="Sizes: 12, 16, 24, 32">
            <Row gap={16}>
              <Icon name="star-filled" size={12} />
              <Icon name="star-filled" size={16} />
              <Icon name="star-filled" size={24} />
              <Icon name="star-filled" size={32} />
            </Row>
          </Variant>
        </Section>

        <Section id="gap-logo" title="Gap Logo">
          <Variant label="Dark (default)">
            <GapLogo height={60} />
          </Variant>
          <Variant label="Light (on dark background)">
            <div style={{ background: "#000", padding: 20, display: "inline-block" }}>
              <GapLogo color="light" height={60} />
            </div>
          </Variant>
          <Variant label="Small (30px)">
            <GapLogo height={30} />
          </Variant>
        </Section>

        <Section id="button" title="Button">
          <Variant label="Variants">
            <Row gap={16}>
              <Button variant="primary">Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="critical">Critical</Button>
            </Row>
          </Variant>
          <Variant label="Loading">
            <Row gap={16}>
              <Button variant="primary" loading>Primary</Button>
              <Button variant="secondary" loading>Secondary</Button>
            </Row>
          </Variant>
          <Variant label="Disabled">
            <Row gap={16}>
              <Button variant="primary" disabled>Primary</Button>
              <Button variant="secondary" disabled>Secondary</Button>
            </Row>
          </Variant>
          <Variant label="Full width">
            <div style={{ maxWidth: 400 }}>
              <Button variant="primary" fullWidth>Full Width Button</Button>
            </div>
          </Variant>
        </Section>

        <Section id="checkbox" title="Checkbox">
          <Variant label="States">
            <Row gap={24}>
              <Checkbox label="Unchecked" />
              <Checkbox label="Checked" defaultChecked />
              <Checkbox label="Disabled" disabled />
              <Checkbox label="Disabled checked" disabled defaultChecked />
            </Row>
          </Variant>
          <Variant label="Checkbox Group">
            <CheckboxGroup label="Select options">
              <Checkbox label="Option A" defaultChecked />
              <Checkbox label="Option B" />
              <Checkbox label="Option C" />
            </CheckboxGroup>
          </Variant>
        </Section>

        <Section id="chip" title="Chip">
          <Variant label="States">
            <Row gap={8}>
              <Chip label="Default" />
              <Chip label="Selected" selected />
              <Chip label="Disabled" disabled />
            </Row>
          </Variant>
          <Variant label="Chip Group">
            <ChipGroup>
              <Chip label="Filter & Sort" selected />
              <Chip label="Category" />
              <Chip label="Size" />
              <Chip label="Color" />
            </ChipGroup>
          </Variant>
        </Section>

        <Section id="divider" title="Divider">
          <Variant label="Default">
            <Divider />
          </Variant>
          <Variant label="Subtle">
            <Divider variant="subtle" />
          </Variant>
        </Section>

        <Section id="handle" title="Handle">
          <Variant label="Sizes">
            <Row gap={16}>
              <Handle size="sm" />
              <Handle size="md" />
              <Handle size="lg" />
            </Row>
          </Variant>
        </Section>

        <Section id="link" title="Link">
          <Variant label="Default">
            <Link href="#">Default link</Link>
          </Variant>
          <Variant label="With underline">
            <Link href="#" underline>Underlined link</Link>
          </Variant>
        </Section>

        <Section id="price" title="Price">
          <Variant label="Regular price (inline)">
            <Price amount="$49.95" />
          </Variant>
          <Variant label="Sale price (inline)">
            <Price amount="$29.99" originalAmount="$49.95" discount="40% off" />
          </Variant>
          <Variant label="Sale price (stacked)">
            <Price amount="$29.99" originalAmount="$49.95" discount="40% off" layout="stacked" />
          </Variant>
          <Variant label="Price range">
            <Price amount="$29.99" rangeEnd="$49.95" />
          </Variant>
        </Section>

        <Section id="radio" title="Radio">
          <Variant label="States">
            <Row gap={24}>
              <Radio label="Unchecked" name="demo-r" value="a" />
              <Radio label="Checked" name="demo-r" value="b" defaultChecked />
              <Radio label="Disabled" name="demo-r2" value="c" disabled />
            </Row>
          </Variant>
          <Variant label="Radio Group">
            <RadioGroup label="Choose size" name="size-group">
              <Radio label="Small" value="s" />
              <Radio label="Medium" value="m" defaultChecked />
              <Radio label="Large" value="l" />
            </RadioGroup>
          </Variant>
        </Section>

        <Section id="switch" title="Switch">
          <Variant label="States">
            <Row gap={24}>
              <Switch label="Off" />
              <Switch label="On" defaultChecked />
              <Switch label="Disabled" disabled />
            </Row>
          </Variant>
        </Section>

        <Section id="text-input" title="Text Input">
          <Variant label="Default">
            <div style={{ maxWidth: 300 }}>
              <TextInput label="Email address" />
            </div>
          </Variant>
          <Variant label="With value (floating label)">
            <div style={{ maxWidth: 300 }}>
              <TextInput label="Email address" defaultValue="user@gap.com" />
            </div>
          </Variant>
          <Variant label="Error">
            <div style={{ maxWidth: 300 }}>
              <TextInput label="Email address" error helperText="Please enter a valid email" />
            </div>
          </Variant>
          <Variant label="Disabled">
            <div style={{ maxWidth: 300 }}>
              <TextInput label="Email address" disabled defaultValue="disabled@gap.com" />
            </div>
          </Variant>
        </Section>

        {/* ==================== COMPONENTS ==================== */}

        <Section id="accordion" title="Accordion">
          <Variant label="Default (collapsed)">
            <div style={{ maxWidth: 400 }}>
              <Accordion>
                <AccordionItem title="Product Details" count={5} subtitle="View details">
                  <p style={{ margin: 0, fontSize: 14, color: "#666" }}>Premium stretch denim. Mid rise. Slim through hip and thigh.</p>
                </AccordionItem>
                <AccordionItem title="Shipping & Returns" subtitle="Free on $50+">
                  <p style={{ margin: 0, fontSize: 14, color: "#666" }}>Free shipping on orders $50+. Free returns within 30 days.</p>
                </AccordionItem>
                <AccordionItem title="Reviews" count={128} defaultExpanded>
                  <p style={{ margin: 0, fontSize: 14, color: "#666" }}>Customers love this product!</p>
                </AccordionItem>
              </Accordion>
            </div>
          </Variant>
        </Section>

        <Section id="bopis-switch" title="BOPIS Switch">
          <Variant label="Default">
            <div style={{ maxWidth: 400 }}>
              <BopisSwitch
                storeLabel="Union Square"
                storeSubtext="0.3 mi"
                availability="In Stock - Few Left"
              />
            </div>
          </Variant>
        </Section>

        <Section id="breadcrumb" title="Breadcrumb">
          <Variant label="Multi-level">
            <Breadcrumb items={[
              { label: "Women", href: "#" },
              { label: "Jeans", href: "#" },
              { label: "Slim Fit", href: "#" },
            ]} />
          </Variant>
          <Variant label="Single level">
            <Breadcrumb items={[{ label: "Home", href: "#" }]} />
          </Variant>
        </Section>

        <Section id="dropdown" title="Dropdown">
          <Variant label="Default">
            <div style={{ maxWidth: 300 }}>
              <Dropdown
                label="Select size"
                options={[
                  { label: "Small", value: "s" },
                  { label: "Medium", value: "m" },
                  { label: "Large", value: "l" },
                  { label: "X-Large", value: "xl" },
                ]}
              />
            </div>
          </Variant>
          <Variant label="With value selected">
            <div style={{ maxWidth: 300 }}>
              <Dropdown
                label="Select size"
                defaultValue="m"
                options={[
                  { label: "Small", value: "s" },
                  { label: "Medium", value: "m" },
                  { label: "Large", value: "l" },
                ]}
              />
            </div>
          </Variant>
          <Variant label="Error state">
            <div style={{ maxWidth: 300 }}>
              <Dropdown
                label="Select size"
                error
                options={[
                  { label: "Small", value: "s" },
                  { label: "Medium", value: "m" },
                ]}
              />
            </div>
          </Variant>
        </Section>

        <Section id="fulfillment" title="Fulfillment">
          <Variant label="Shipping selected">
            <div style={{ maxWidth: 400 }}>
              <Fulfillment>
                <FulfillmentTile title="Shipping" availability="In Stock" selected>
                  Free on orders $50+
                </FulfillmentTile>
                <FulfillmentTile title="Pick Up" availability="Available nearby">
                  Ready in 2 hours
                </FulfillmentTile>
              </Fulfillment>
            </div>
          </Variant>
          <Variant label="Pickup selected">
            <div style={{ maxWidth: 400 }}>
              <Fulfillment>
                <FulfillmentTile title="Shipping" availability="In Stock">
                  Free on orders $50+
                </FulfillmentTile>
                <FulfillmentTile title="Pick Up" availability="Available nearby" selected>
                  Ready in 2 hours
                </FulfillmentTile>
              </Fulfillment>
            </div>
          </Variant>
        </Section>

        <Section id="notification" title="Notification">
          <Variant label="Banner variants">
            <div style={{ display: "flex", flexDirection: "column", gap: 12, maxWidth: 500 }}>
              <Notification type="info" variant="banner" onDismiss={() => {}}>This is an informational banner.</Notification>
              <Notification type="warning" variant="banner" onDismiss={() => {}}>This is a warning banner.</Notification>
              <Notification type="success" variant="banner" onDismiss={() => {}}>This is a success banner.</Notification>
              <Notification type="error" variant="banner" onDismiss={() => {}}>This is an error banner.</Notification>
            </div>
          </Variant>
          <Variant label="Inline variants">
            <div style={{ display: "flex", flexDirection: "column", gap: 12, maxWidth: 500 }}>
              <Notification type="info" variant="inline">Inline info message.</Notification>
              <Notification type="success" variant="inline">Inline success message.</Notification>
            </div>
          </Variant>
          <Variant label="Bare variant">
            <Notification type="warning" variant="bare">Bare warning text.</Notification>
          </Variant>
        </Section>

        <Section id="pagination" title="Pagination">
          <Variant label="View more">
            <div style={{ maxWidth: 300 }}>
              <Pagination shown={24} total={128} moreCount={24} onLoadMore={() => {}} />
            </div>
          </Variant>
          <Variant label="Loading">
            <div style={{ maxWidth: 300 }}>
              <Pagination shown={48} total={128} loading />
            </div>
          </Variant>
          <Variant label="Back to top">
            <div style={{ maxWidth: 300 }}>
              <Pagination shown={128} total={128} showBackToTop onBackToTop={() => {}} />
            </div>
          </Variant>
        </Section>

        <Section id="popover" title="Popover">
          <Variant label="Positions">
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 48, padding: 48 }}>
              <Popover position="top"><p style={{ margin: 0, fontSize: 14 }}>Top popover</p></Popover>
              <Popover position="bottom"><p style={{ margin: 0, fontSize: 14 }}>Bottom popover</p></Popover>
              <Popover position="left"><p style={{ margin: 0, fontSize: 14 }}>Left popover</p></Popover>
              <Popover position="right"><p style={{ margin: 0, fontSize: 14 }}>Right popover</p></Popover>
            </div>
          </Variant>
        </Section>

        <Section id="range-slider" title="Range Slider">
          <Variant label="Basic range slider">
            <div style={{ maxWidth: 400 }}>
              <RangeSlider min={0} max={200} defaultLow={40} defaultHigh={160} />
            </div>
          </Variant>
          <Variant label="Price Filter (composed)">
            <div style={{ maxWidth: 400 }}>
              <PriceFilter min={0} max={300} defaultLow={25} defaultHigh={250} step={5} onReset={() => {}} />
            </div>
          </Variant>
        </Section>

        <Section id="selector" title="Selector">
          <Variant label="Size selector">
            <div style={{ maxWidth: 400 }}>
              <SelectorGroup label="Size" selectedLabel="M">
                <Selector
                  defaultValue="m"
                  options={[
                    { label: "XS", value: "xs" },
                    { label: "S", value: "s" },
                    { label: "M", value: "m" },
                    { label: "L", value: "l" },
                    { label: "XL", value: "xl" },
                    { label: "XXL", value: "xxl", unavailable: true },
                  ]}
                />
              </SelectorGroup>
            </div>
          </Variant>
        </Section>

        <Section id="selector-swatch" title="Selector Swatch">
          <Variant label="Sizes">
            <Row gap={16}>
              <SelectorSwatch color="#2C3E50" label="xs" size="xs" />
              <SelectorSwatch color="#8BA3C7" label="sm" size="sm" />
              <SelectorSwatch color="#E74C3C" label="md" size="md" />
              <SelectorSwatch color="#27AE60" label="lg" size="lg" active />
              <SelectorSwatch color="#F39C12" label="xl" size="xl" />
            </Row>
          </Variant>
          <Variant label="States">
            <Row gap={16}>
              <SelectorSwatch color="#2C3E50" label="Default" />
              <SelectorSwatch color="#8BA3C7" label="Active" active />
              <SelectorSwatch color="#E74C3C" label="Unavailable" unavailable />
            </Row>
          </Variant>
          <Variant label="Swatch Grid">
            <SwatchGrid>
              <SelectorSwatch color="#1A1A1A" label="Black" active />
              <SelectorSwatch color="#FFFFFF" label="White" />
              <SelectorSwatch color="#8BA3C7" label="Light Wash" />
              <SelectorSwatch color="#2C3E50" label="Dark Wash" />
              <SelectorSwatch color="#C0392B" label="Red" unavailable />
            </SwatchGrid>
          </Variant>
        </Section>

        <Section id="tabs" title="Tabs">
          <Variant label="Default">
            <div style={{ maxWidth: 400 }}>
              <Tabs
                title="Shop by"
                tabs={[
                  { label: "Shipping", value: "shipping" },
                  { label: "Pick Up", value: "pickup" },
                ]}
                defaultValue="shipping"
              />
            </div>
          </Variant>
          <Variant label="Three tabs">
            <div style={{ maxWidth: 500 }}>
              <Tabs
                tabs={[
                  { label: "Description", value: "desc" },
                  { label: "Reviews", value: "reviews" },
                  { label: "Q&A", value: "qa" },
                ]}
                defaultValue="desc"
              />
            </div>
          </Variant>
        </Section>

        {/* ==================== TEMPLATES ==================== */}

        <Section id="global-header" title="Global Header">
          <Variant label="Default with bag count">
            <GlobalHeader bagCount={3} />
          </Variant>
          <Variant label="No bag items">
            <GlobalHeader bagCount={0} />
          </Variant>
        </Section>

        <Section id="global-footer" title="Global Footer">
          <Variant label="Default">
            <div style={{ border: "1px solid #eee" }}>
              <GlobalFooter />
            </div>
          </Variant>
        </Section>

        <Section id="search-input" title="Search Input">
          <Variant label="Empty (default)">
            <SearchInput />
          </Variant>
          <Variant label="With value">
            <SearchInput defaultValue="denim jacket" />
          </Variant>
        </Section>

        <Section id="product-card" title="Product Card">
          <Variant label="Default variant — full card">
            <Row gap={24}>
              <ProductCard
                name="Mid Rise Vintage Slim Jeans"
                originalPrice="$79.95"
                salePrice="$49.99"
                discount="38% off"
                badge="New"
                marketingFlag="Selling fast"
                rating={4}
                reviewCount={128}
                colorCount={6}
              />
              <ProductCard
                name="Relaxed Fit T-Shirt"
                salePrice="$24.95"
                rating={5}
                reviewCount={52}
                colorCount={2}
              />
            </Row>
          </Variant>
          <Variant label="Mini variant">
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <ProductCard
                variant="mini"
                name="Classic Denim Jacket"
                originalPrice="$89.95"
                salePrice="$59.99"
                discount="33% off"
              />
              <ProductCard
                variant="mini"
                name="Relaxed Fit Khakis"
                salePrice="$39.95"
              />
            </div>
          </Variant>
        </Section>

        <Section id="mega-nav" title="Mega Navigation">
          <Variant label="Default (hover departments to see dropdown)">
            <div style={{ border: "1px solid #eee", position: "relative" }}>
              <MegaNav
                logo={<GapLogo height={40} />}
                utilityLinks={[
                  { label: "Find a Store", href: "#" },
                  { label: "Rewards", href: "#" },
                  { label: "Gift Card", href: "#" },
                ]}
                departments={[
                  {
                    label: "Women", href: "#",
                    categories: [
                      { title: "New & Featured", links: [{ label: "New Arrivals", href: "#" }, { label: "Spring Party Shop", href: "#" }, { label: "Vacation Shop", href: "#" }, { label: "Denim Edit", href: "#" }, { label: "Trend Edit", href: "#" }] },
                      { title: "Categories", links: [{ label: "Shop All Styles", href: "#" }, { label: "Jeans", href: "#" }, { label: "Pants", href: "#" }, { label: "Shorts", href: "#" }, { label: "T-Shirts", href: "#" }, { label: "Shirts", href: "#" }, { label: "Sweaters", href: "#" }, { label: "Coats & Jackets", href: "#" }, { label: "Dresses", href: "#" }, { label: "Swimsuits", href: "#" }] },
                      { title: "Shoes & Accessories", links: [{ label: "Shop All Accessories", href: "#" }, { label: "Shoes", href: "#" }, { label: "Bags & Backpacks", href: "#" }, { label: "Belts", href: "#" }, { label: "Hats", href: "#" }] },
                    ],
                    marketingImages: [
                      { imageUrl: "https://placehold.co/208x290/f3f3f3/999?text=New+Arrivals", label: "Shop new arrivals", href: "#", position: "left" },
                      { imageUrl: "https://placehold.co/208x290/f3f3f3/999?text=Vacation", label: "Visit the Vacation Shop", href: "#", position: "right" },
                    ],
                  },
                  {
                    label: "Men", href: "#",
                    categories: [
                      { title: "New & Featured", links: [{ label: "New Arrivals", href: "#" }, { label: "Best Sellers", href: "#" }, { label: "Vacation Shop", href: "#" }] },
                      { title: "Categories", links: [{ label: "Shop All Styles", href: "#" }, { label: "Jeans", href: "#" }, { label: "Pants", href: "#" }, { label: "Shorts", href: "#" }, { label: "T-Shirts", href: "#" }, { label: "Polos", href: "#" }, { label: "Shirts", href: "#" }, { label: "Sweaters", href: "#" }] },
                      { title: "Accessories", links: [{ label: "Shoes", href: "#" }, { label: "Belts", href: "#" }, { label: "Bags", href: "#" }] },
                    ],
                    marketingImages: [
                      { imageUrl: "https://placehold.co/208x290/f3f3f3/999?text=Spring+Edit", label: "Shop the spring edit", href: "#", position: "left" },
                      { imageUrl: "https://placehold.co/208x290/f3f3f3/999?text=Denim", label: "Shop men's denim", href: "#", position: "right" },
                    ],
                  },
                  {
                    label: "Girls", href: "#",
                    categories: [
                      { title: "New & Featured", links: [{ label: "New Arrivals", href: "#" }, { label: "Character Shop", href: "#" }] },
                      { title: "Categories", links: [{ label: "Tops", href: "#" }, { label: "Jeans", href: "#" }, { label: "Dresses", href: "#" }, { label: "Shorts", href: "#" }, { label: "Activewear", href: "#" }] },
                    ],
                    marketingImages: [
                      { imageUrl: "https://placehold.co/208x290/f3f3f3/999?text=New+In", label: "Shop new arrivals", href: "#", position: "left" },
                    ],
                  },
                  {
                    label: "Boys", href: "#",
                    categories: [
                      { title: "New & Featured", links: [{ label: "New Arrivals", href: "#" }, { label: "Character Shop", href: "#" }] },
                      { title: "Categories", links: [{ label: "Shop All Styles", href: "#" }, { label: "Jeans", href: "#" }, { label: "Pants", href: "#" }, { label: "Joggers & Sweatpants", href: "#" }, { label: "Shorts", href: "#" }, { label: "School Uniforms", href: "#" }, { label: "T-Shirts", href: "#" }, { label: "Shirts", href: "#" }, { label: "Polos", href: "#" }, { label: "Sweatshirts & Sweatpants", href: "#" }, { label: "Swimsuits", href: "#" }, { label: "Pajamas", href: "#" }, { label: "Socks & Underwear", href: "#" }] },
                      { title: "Shoes & Accessories", links: [{ label: "Shop All Accessories", href: "#" }, { label: "Shoes", href: "#" }, { label: "Bags & Backpacks", href: "#" }, { label: "Belts", href: "#" }, { label: "Hats", href: "#" }] },
                      { title: "Licensed Collections", links: [{ label: "Team USA", href: "#" }, { label: "Character Shop", href: "#" }] },
                    ],
                    marketingImages: [
                      { imageUrl: "https://placehold.co/208x290/f3f3f3/999?text=New+Arrivals", label: "Shop new arrivals", href: "#", position: "left" },
                      { imageUrl: "https://placehold.co/208x290/f3f3f3/999?text=Vacation", label: "Visit the Vacation Shop", href: "#", position: "right" },
                    ],
                  },
                  {
                    label: "Baby & Toddler", href: "#",
                    categories: [
                      { title: "Baby Girl", links: [{ label: "New Arrivals", href: "#" }, { label: "Dresses", href: "#" }, { label: "Bodysuits", href: "#" }, { label: "Sets", href: "#" }] },
                      { title: "Baby Boy", links: [{ label: "New Arrivals", href: "#" }, { label: "Bodysuits", href: "#" }, { label: "Sets", href: "#" }, { label: "Shorts", href: "#" }] },
                      { title: "Toddler Girl", links: [{ label: "Dresses", href: "#" }, { label: "Tops", href: "#" }, { label: "Shorts", href: "#" }] },
                      { title: "Toddler Boy", links: [{ label: "Tops", href: "#" }, { label: "Shorts", href: "#" }, { label: "Jeans", href: "#" }] },
                    ],
                    marketingImages: [
                      { imageUrl: "https://placehold.co/208x290/f3f3f3/999?text=Baby+Sets", label: "Shop matching sets", href: "#", position: "right" },
                    ],
                  },
                  { label: "GapStudio", href: "#",
                    categories: [
                      { title: "Shop", links: [{ label: "New Arrivals", href: "#" }, { label: "Best Sellers", href: "#" }, { label: "Shop All", href: "#" }] },
                    ],
                  },
                  { label: "GapX", href: "#",
                    categories: [
                      { title: "Collaborations", links: [{ label: "New Arrivals", href: "#" }, { label: "Shop All", href: "#" }] },
                    ],
                  },
                  { label: "Sale", href: "#", sale: true,
                    categories: [
                      { title: "Women", links: [{ label: "Tops", href: "#" }, { label: "Jeans", href: "#" }, { label: "Dresses", href: "#" }] },
                      { title: "Men", links: [{ label: "Tops", href: "#" }, { label: "Jeans", href: "#" }, { label: "Shorts", href: "#" }] },
                      { title: "Kids & Baby", links: [{ label: "Girls", href: "#" }, { label: "Boys", href: "#" }, { label: "Baby", href: "#" }] },
                    ],
                  },
                ]}
                searchSlot={<SearchInput />}
              />
            </div>
          </Variant>
        </Section>

        <Section id="hamburger-nav" title="Hamburger Navigation">
          <Variant label="Click to open">
            <Button variant="secondary" onClick={() => setHamOpen(true)}>Open Hamburger Nav</Button>
            <HamburgerNav
              open={hamOpen}
              onClose={() => setHamOpen(false)}
              sections={[
                {
                  items: [
                    { label: "New", hasChildren: true },
                    { label: "Women", hasChildren: true },
                    { label: "Men", hasChildren: true },
                    { label: "Girls", hasChildren: true },
                    { label: "Boys", hasChildren: true },
                    { label: "Baby & Toddler", hasChildren: true },
                    { label: "Sale", hasChildren: true },
                  ],
                },
                {
                  secondary: true,
                  items: [
                    { label: "Customer Service" },
                    { label: "Orders & Returns" },
                    { label: "Gap Rewards", hasChildren: true },
                    { label: "Gift Cards", hasChildren: true },
                    { label: "Find a Store" },
                    { label: "Sign In" },
                  ],
                },
              ]}
            />
          </Variant>
        </Section>

        <Section id="filter-sort" title="Filter & Sort">
          <Variant label="Fully wired: click any chip to open the drawer to that section">
            <FilterControls
              chips={[
                { label: "Filter & Sort", value: "filter-sort" },
                { label: "Category", value: "category" },
                { label: "Size", value: "size" },
                { label: "Color", value: "color" },
                { label: "Price", value: "price" },
              ]}
              onChipClick={(chipValue) => {
                const chipList = ["filter-sort", "category", "size", "color", "price"];
                const idx = chipList.indexOf(chipValue);
                setFilterExpandedSection(idx > 0 ? idx - 1 : undefined);
                setFilterOpen(true);
              }}
              activeFilters={[
                { label: "Blue", value: "blue" },
                { label: "Medium", value: "medium" },
                { label: "Under $50", value: "under50" },
              ]}
              onRemoveFilter={() => {}}
              onClearAll={() => {}}
              resultCount="128 Results"
            />
            <FilterDrawer
              open={filterOpen}
              title="Filter & Sort"
              onClose={() => setFilterOpen(false)}
              defaultExpandedIndex={filterExpandedSection}
              sections={[
                { title: "Category", count: 12, subtitle: "Tops, Dresses, Jeans", children: (
                  <CheckboxGroup>
                    <Checkbox label="Tops" defaultChecked />
                    <Checkbox label="Dresses" defaultChecked />
                    <Checkbox label="Jeans" />
                    <Checkbox label="Pants" />
                    <Checkbox label="Shorts" />
                    <Checkbox label="Sweaters" />
                  </CheckboxGroup>
                )},
                { title: "Size", count: 8, subtitle: "S, M, L", children: (
                  <Selector
                    defaultValue="m"
                    options={[
                      { label: "XS", value: "xs" },
                      { label: "S", value: "s" },
                      { label: "M", value: "m" },
                      { label: "L", value: "l" },
                      { label: "XL", value: "xl" },
                      { label: "XXL", value: "xxl" },
                    ]}
                  />
                )},
                { title: "Color", count: 6, subtitle: "All colors", children: (
                  <StatefulSwatchGrid swatches={[
                    { color: "#1A1A1A", label: "Black" },
                    { color: "#FFFFFF", label: "White" },
                    { color: "#2C3E50", label: "Navy" },
                    { color: "#8BA3C7", label: "Light Blue" },
                    { color: "#C4A882", label: "Khaki" },
                    { color: "#D32F2F", label: "Red" },
                  ]} />
                )},
                { title: "Price", subtitle: "$0 – $200", children: (
                  <PriceFilter min={0} max={200} defaultLow={25} defaultHigh={150} step={5} />
                )},
                { title: "Sort By", children: (
                  <RadioGroup name="preview-sort">
                    <Radio label="Featured" value="featured" defaultChecked />
                    <Radio label="Newest" value="newest" />
                    <Radio label="Price: Low to High" value="price-asc" />
                    <Radio label="Price: High to Low" value="price-desc" />
                  </RadioGroup>
                )},
              ]}
              applyLabel="View 128 Results"
              onApply={() => setFilterOpen(false)}
            />
          </Variant>
        </Section>

        {/* ==================== COMPOSITIONS ==================== */}

        <Section id="buy-box" title="Buy Box">
          <Variant label="Full PDP buy box composition">
            <div style={{
              maxWidth: 400,
              display: "flex",
              flexDirection: "column",
              gap: 16,
              padding: 24,
              border: "1px solid #ededed",
            }}>
              <Breadcrumb items={[
                { label: "Women", href: "#" },
                { label: "Jeans", href: "#" },
                { label: "Slim Fit", href: "#" },
              ]} />

              <h1 style={{
                fontFamily: "var(--font-family-base)",
                fontSize: "var(--text-header-font-size)",
                fontWeight: "var(--font-weight-base)",
                letterSpacing: "var(--text-header-letter-spacing)",
                margin: 0,
              }}>
                Mid Rise Vintage Slim Jeans
              </h1>

              <Price
                amount="$49.99"
                originalAmount="$79.95"
                discount="38% off"
                layout="stacked"
              />

              <Notification type="info" variant="inline">
                Extra 40% off with code SAVE40
              </Notification>

              <SelectorGroup label="Color" selectedLabel="Dark Wash">
                <SwatchGrid>
                  <SelectorSwatch color="#2C3E50" label="Dark Wash" active />
                  <SelectorSwatch color="#8BA3C7" label="Light Wash" />
                  <SelectorSwatch color="#1A1A1A" label="Black" />
                  <SelectorSwatch color="#C4A882" label="Khaki" />
                  <SelectorSwatch color="#FFFFFF" label="White" />
                </SwatchGrid>
              </SelectorGroup>

              <SelectorGroup label="Size" selectedLabel="8">
                <Selector
                  options={[
                    { label: "00", value: "00" },
                    { label: "0", value: "0" },
                    { label: "2", value: "2" },
                    { label: "4", value: "4" },
                    { label: "6", value: "6" },
                    { label: "8", value: "8" },
                    { label: "10", value: "10" },
                    { label: "12", value: "12", unavailable: true },
                    { label: "14", value: "14" },
                    { label: "16", value: "16" },
                  ]}
                  defaultValue="8"
                />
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
                storeName="Gap — Union Square"
                storeHref="#"
                description="Find items available for pickup"
              />

              <Accordion>
                <AccordionItem title="Product Details">
                  <p style={{ margin: 0, fontSize: 14, lineHeight: 1.5 }}>
                    Mid rise. Slim through hip and thigh. 10" front rise, 27" inseam.
                    Premium stretch denim with authentic whiskering. 92% cotton, 6% recycled
                    polyester, 2% elastane.
                  </p>
                </AccordionItem>
                <AccordionItem title="Fit & Sizing">
                  <p style={{ margin: 0, fontSize: 14, lineHeight: 1.5 }}>
                    Model is 5'10" and wearing a size 8. Snug fit — if between sizes, size up.
                    Available in Regular and Tall lengths.
                  </p>
                </AccordionItem>
                <AccordionItem title="Shipping & Returns">
                  <p style={{ margin: 0, fontSize: 14, lineHeight: 1.5 }}>
                    Free shipping on orders over $50. Free returns within 30 days of purchase.
                    Items must be unworn with tags attached.
                  </p>
                </AccordionItem>
              </Accordion>
            </div>
          </Variant>
        </Section>

        <div style={{ height: 100 }} />
      </main>
    </div>
  );
}
