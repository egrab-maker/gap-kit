import React from "react";
import { Switch } from "./Switch";

export interface BopisSwitchProps {
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  storeName?: string;
  storeHref?: string;
  description?: string;
  className?: string;
}

export function BopisSwitch({
  checked = false,
  onChange,
  storeName,
  storeHref,
  description = "Find items available for pickup",
  className,
}: BopisSwitchProps) {
  const classes = ["gap-bopis-switch", className].filter(Boolean).join(" ");
  const showStore = checked && storeName;

  return (
    <div className={classes}>
      <hr className="gap-divider gap-divider--subtle" />
      <div className="gap-bopis-switch-content">
        <div className="gap-bopis-switch-header">
          <span className="gap-bopis-switch-title">Store Pickup</span>
          <Switch
            checked={checked}
            onChange={onChange}
            aria-label="Toggle store pickup"
          />
        </div>
        {!showStore && (
          <span className="gap-bopis-switch-description">{description}</span>
        )}
        {showStore && (
          <a
            className="gap-link gap-link--inline gap-bopis-switch-store"
            href={storeHref}
          >
            {storeName}
          </a>
        )}
      </div>
    </div>
  );
}
