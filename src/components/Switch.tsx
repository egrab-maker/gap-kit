import React from "react";

export interface SwitchProps {
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  showLabel?: boolean;
  disabled?: boolean;
  className?: string;
  "aria-label"?: string;
}

export function Switch({
  checked,
  defaultChecked,
  onChange,
  showLabel = false,
  disabled = false,
  className,
  "aria-label": ariaLabel,
}: SwitchProps) {
  const [internalChecked, setInternalChecked] = React.useState(
    defaultChecked ?? false
  );
  const isControlled = checked !== undefined;
  const isOn = isControlled ? checked : internalChecked;

  const handleClick = () => {
    if (disabled) return;
    const next = !isOn;
    if (!isControlled) setInternalChecked(next);
    onChange?.(next);
  };

  const classes = [
    "gap-switch",
    isOn ? "gap-switch--on" : "gap-switch--off",
    disabled && "gap-switch--disabled",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isOn}
      aria-label={ariaLabel}
      className={classes}
      disabled={disabled}
      onClick={handleClick}
    >
      {isOn && showLabel && <span className="gap-switch-label">ON</span>}
      <span className="gap-switch-thumb" />
      {!isOn && showLabel && <span className="gap-switch-label">OFF</span>}
    </button>
  );
}
