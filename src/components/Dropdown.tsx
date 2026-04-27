import React, { useId, useState, useRef, useEffect, useCallback } from "react";

export interface DropdownOption {
  label: string;
  value: string;
}

export interface DropdownProps {
  label: string;
  options: DropdownOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  error?: boolean;
  disabled?: boolean;
  className?: string;
  id?: string;
}

export function Dropdown({
  label,
  options,
  value,
  defaultValue,
  onChange,
  error = false,
  disabled = false,
  className,
  id: idProp,
}: DropdownProps) {
  const autoId = useId();
  const id = idProp ?? autoId;
  const listboxId = `${id}-listbox`;

  const [open, setOpen] = useState(false);
  const [internalValue, setInternalValue] = useState(defaultValue ?? "");
  const [activeIndex, setActiveIndex] = useState(-1);

  const isControlled = value !== undefined;
  const currentValue = isControlled ? value : internalValue;

  const selectedOption = options.find((o) => o.value === currentValue);
  const isFilled = currentValue !== "";

  const wrapperRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const select = useCallback(
    (val: string) => {
      if (!isControlled) setInternalValue(val);
      onChange?.(val);
      setOpen(false);
      triggerRef.current?.focus();
    },
    [isControlled, onChange],
  );

  useEffect(() => {
    if (!open) return;
    function handleClickOutside(e: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  useEffect(() => {
    if (open) {
      const idx = options.findIndex((o) => o.value === currentValue);
      setActiveIndex(idx >= 0 ? idx : 0);
    }
  }, [open, options, currentValue]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (disabled) return;

    switch (e.key) {
      case "Enter":
      case " ":
        e.preventDefault();
        if (open && activeIndex >= 0) {
          select(options[activeIndex].value);
        } else {
          setOpen(true);
        }
        break;
      case "ArrowDown":
        e.preventDefault();
        if (!open) {
          setOpen(true);
        } else {
          setActiveIndex((i) => Math.min(i + 1, options.length - 1));
        }
        break;
      case "ArrowUp":
        e.preventDefault();
        if (open) {
          setActiveIndex((i) => Math.max(i - 1, 0));
        }
        break;
      case "Escape":
        if (open) {
          e.preventDefault();
          setOpen(false);
          triggerRef.current?.focus();
        }
        break;
      case "Tab":
        if (open) setOpen(false);
        break;
    }
  };

  const wrapperClasses = [
    "gap-dropdown",
    open && "gap-dropdown--open",
    error && "gap-dropdown--error",
    disabled && "gap-dropdown--disabled",
    isFilled && "gap-dropdown--filled",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={wrapperClasses} ref={wrapperRef}>
      <button
        ref={triggerRef}
        type="button"
        id={id}
        className="gap-dropdown-trigger"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-labelledby={isFilled ? `${id}-label` : undefined}
        aria-label={!isFilled ? label : undefined}
        disabled={disabled}
        onClick={() => setOpen((v) => !v)}
        onKeyDown={handleKeyDown}
      >
        {isFilled && (
          <span className="gap-dropdown-floating-label" id={`${id}-label`}>
            {label}
          </span>
        )}
        <span className="gap-dropdown-value">
          {isFilled ? selectedOption?.label ?? currentValue : label}
        </span>
        <svg
          className={`gap-dropdown-chevron${open ? " gap-dropdown-chevron--up" : ""}`}
          width="10"
          height="6"
          viewBox="0 0 10 6"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M1 1L5 5L9 1"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {open && (
        <div
          className="gap-dropdown-menu"
          id={listboxId}
          role="listbox"
          aria-labelledby={id}
          tabIndex={-1}
          onKeyDown={handleKeyDown}
        >
          {options.map((option, i) => {
            const isSelected = option.value === currentValue;
            const isActive = i === activeIndex;
            const rowClasses = [
              "gap-dropdown-option",
              isSelected && "gap-dropdown-option--selected",
              isActive && "gap-dropdown-option--active",
            ]
              .filter(Boolean)
              .join(" ");

            return (
              <div
                key={option.value}
                className={rowClasses}
                role="option"
                aria-selected={isSelected}
                onMouseEnter={() => setActiveIndex(i)}
                onClick={() => select(option.value)}
              >
                {option.label}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
