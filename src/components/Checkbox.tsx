import React, { useId } from "react";

export interface CheckboxProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: React.ReactNode;
  error?: boolean;
}

function CheckmarkIcon() {
  return (
    <svg
      className="gap-checkbox-checkmark"
      width="16"
      height="12"
      viewBox="0 0 16 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M1 6L5.5 10.5L15 1"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="square"
      />
    </svg>
  );
}

export function Checkbox({
  label,
  error = false,
  disabled = false,
  className,
  id: idProp,
  ...rest
}: CheckboxProps) {
  const autoId = useId();
  const id = idProp ?? autoId;

  const wrapperClasses = [
    "gap-checkbox",
    error && "gap-checkbox--error",
    disabled && "gap-checkbox--disabled",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <label className={wrapperClasses} htmlFor={id}>
      <span className="gap-checkbox-control">
        <input
          id={id}
          type="checkbox"
          className="gap-checkbox-input"
          disabled={disabled}
          aria-invalid={error || undefined}
          {...rest}
        />
        <span className="gap-checkbox-box" aria-hidden="true">
          <CheckmarkIcon />
        </span>
      </span>
      {label != null && (
        <span className="gap-checkbox-label">
          {label}
        </span>
      )}
    </label>
  );
}

export interface CheckboxGroupProps {
  children: React.ReactNode;
  label?: string;
  error?: boolean;
  className?: string;
}

export function CheckboxGroup({
  children,
  label,
  error = false,
  className,
}: CheckboxGroupProps) {
  const classes = [
    "gap-checkbox-group",
    error && "gap-checkbox-group--error",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <fieldset className={classes} role="group">
      {label && <legend className="gap-checkbox-group-legend">{label}</legend>}
      {children}
    </fieldset>
  );
}
