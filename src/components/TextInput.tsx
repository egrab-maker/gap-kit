import React, { useId, useState } from "react";

export interface TextInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  label: string;
  error?: boolean;
  helperText?: string;
  errorText?: string;
  maxLength?: number;
  className?: string;
}

export function TextInput({
  label,
  error = false,
  helperText,
  errorText,
  maxLength,
  className,
  id: idProp,
  disabled = false,
  value,
  defaultValue,
  onFocus,
  onBlur,
  onChange,
  ...rest
}: TextInputProps) {
  const autoId = useId();
  const id = idProp ?? autoId;
  const helperId = `${id}-helper`;

  const [focused, setFocused] = useState(false);
  const [internalValue, setInternalValue] = useState(
    (defaultValue as string) ?? ""
  );
  const isControlled = value !== undefined;
  const currentValue = isControlled ? String(value) : internalValue;
  const isFilled = currentValue.length > 0;
  const isFloating = focused || isFilled;

  const wrapperClasses = [
    "gap-text-input",
    focused && "gap-text-input--focused",
    error && "gap-text-input--error",
    disabled && "gap-text-input--disabled",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const assistiveText = error ? errorText : helperText;

  return (
    <div className={wrapperClasses}>
      <div className="gap-text-input-field">
        {isFloating && (
          <span className="gap-text-input-floating-label">{label}</span>
        )}
        <input
          id={id}
          className="gap-text-input-input"
          disabled={disabled}
          placeholder={!isFloating ? label : undefined}
          value={isControlled ? currentValue : undefined}
          defaultValue={!isControlled ? defaultValue : undefined}
          maxLength={maxLength}
          aria-invalid={error || undefined}
          aria-describedby={assistiveText ? helperId : undefined}
          onFocus={(e) => {
            setFocused(true);
            onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            onBlur?.(e);
          }}
          onChange={(e) => {
            if (!isControlled) setInternalValue(e.target.value);
            onChange?.(e);
          }}
          {...rest}
        />
      </div>
      {assistiveText && (
        <div className="gap-text-input-helper" id={helperId}>
          <span className="gap-text-input-helper-text">{assistiveText}</span>
          {maxLength != null && (
            <span className="gap-text-input-helper-count">
              {currentValue.length}/{maxLength}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
