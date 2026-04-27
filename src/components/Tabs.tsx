import React, { useState } from "react";

export interface Tab {
  label: string;
  value: string;
}

export interface TabsProps {
  /** Header text above the tab bar */
  title?: string;
  tabs: Tab[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  className?: string;
}

export function Tabs({
  title,
  tabs,
  value,
  defaultValue,
  onChange,
  className,
}: TabsProps) {
  const [internalValue, setInternalValue] = useState(
    defaultValue ?? tabs[0]?.value ?? "",
  );
  const isControlled = value !== undefined;
  const currentValue = isControlled ? value : internalValue;

  const handleSelect = (val: string) => {
    if (!isControlled) setInternalValue(val);
    onChange?.(val);
  };

  const classes = ["gap-tabs", className].filter(Boolean).join(" ");

  return (
    <div className={classes}>
      {title && <span className="gap-tabs-title">{title}</span>}
      <div className="gap-tabs-bar" role="tablist">
        {tabs.map((tab) => {
          const isSelected = tab.value === currentValue;
          return (
            <button
              key={tab.value}
              type="button"
              role="tab"
              className={`gap-tabs-tab${isSelected ? " gap-tabs-tab--selected" : ""}`}
              aria-selected={isSelected}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => handleSelect(tab.value)}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
