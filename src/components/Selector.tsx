import React from "react";

export interface SelectorOption {
  label: string;
  value: string;
  unavailable?: boolean;
  disabled?: boolean;
}

export interface SelectorProps {
  options: SelectorOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  className?: string;
}

export function Selector({
  options,
  value,
  defaultValue,
  onChange,
  className,
}: SelectorProps) {
  const [internalValue, setInternalValue] = React.useState(defaultValue ?? "");
  const isControlled = value !== undefined;
  const currentValue = isControlled ? value : internalValue;

  const handleSelect = (val: string, option: SelectorOption) => {
    if (option.disabled || option.unavailable) return;
    if (!isControlled) setInternalValue(val);
    onChange?.(val);
  };

  const classes = ["gap-selector", className].filter(Boolean).join(" ");

  return (
    <div className={classes} role="radiogroup">
      {options.map((option) => {
        const isSelected = option.value === currentValue;
        const pillClasses = [
          "gap-selector-pill",
          isSelected && "gap-selector-pill--selected",
          option.unavailable && "gap-selector-pill--unavailable",
          option.disabled && "gap-selector-pill--disabled",
        ]
          .filter(Boolean)
          .join(" ");

        return (
          <button
            key={option.value}
            type="button"
            className={pillClasses}
            role="radio"
            aria-checked={isSelected}
            aria-disabled={option.disabled || option.unavailable || undefined}
            onClick={() => handleSelect(option.value, option)}
          >
            {option.label}
            {option.unavailable && (
              <span className="gap-selector-slash" aria-hidden="true" />
            )}
          </button>
        );
      })}
    </div>
  );
}

export interface SelectorGroupProps {
  label: string;
  /** Currently selected value label shown after the header */
  selectedLabel?: string;
  children: React.ReactNode;
  className?: string;
}

export function SelectorGroup({
  label,
  selectedLabel,
  children,
  className,
}: SelectorGroupProps) {
  const classes = ["gap-selector-group", className].filter(Boolean).join(" ");
  return (
    <fieldset className={classes}>
      <legend className="gap-selector-group-header">
        <span className="gap-selector-group-title">{label}</span>
        {selectedLabel && (
          <span className="gap-selector-group-selected">{selectedLabel}</span>
        )}
      </legend>
      <div className="gap-selector-group-options">{children}</div>
    </fieldset>
  );
}
