import React, { useId } from "react";

export interface RadioProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: React.ReactNode;
  error?: boolean;
}

export function Radio({
  label,
  error = false,
  disabled = false,
  className,
  id: idProp,
  ...rest
}: RadioProps) {
  const autoId = useId();
  const id = idProp ?? autoId;

  const wrapperClasses = [
    "gap-radio",
    error && "gap-radio--error",
    disabled && "gap-radio--disabled",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <label className={wrapperClasses} htmlFor={id}>
      <span className="gap-radio-control">
        <input
          id={id}
          type="radio"
          className="gap-radio-input"
          disabled={disabled}
          aria-invalid={error || undefined}
          {...rest}
        />
        <span className="gap-radio-circle" aria-hidden="true" />
      </span>
      {label != null && (
        <span className="gap-radio-label">
          {label}
        </span>
      )}
    </label>
  );
}

export interface RadioGroupProps {
  children: React.ReactNode;
  label?: string;
  name: string;
  error?: boolean;
  className?: string;
}

export function RadioGroup({
  children,
  label,
  name,
  error = false,
  className,
}: RadioGroupProps) {
  const classes = [
    "gap-radio-group",
    error && "gap-radio-group--error",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <fieldset className={classes} role="radiogroup">
      {label && <legend className="gap-radio-group-legend">{label}</legend>}
      {React.Children.map(children, (child) => {
        if (React.isValidElement<RadioProps>(child)) {
          return React.cloneElement(child, { name } as Partial<RadioProps>);
        }
        return child;
      })}
    </fieldset>
  );
}
