import React, { useState, useRef } from "react";

export interface SearchInputProps {
  /** Current search value (controlled) */
  value?: string;
  /** Default value (uncontrolled) */
  defaultValue?: string;
  /** Placeholder text */
  placeholder?: string;
  /** Called when value changes */
  onChange?: (value: string) => void;
  /** Called when user submits (Enter key or search icon click) */
  onSubmit?: (value: string) => void;
  /** Called when Clear is clicked */
  onClear?: () => void;
  className?: string;
}

function SearchIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M16 16l4.5 4.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SearchInput({
  value,
  defaultValue = "",
  placeholder = "Search",
  onChange,
  onSubmit,
  onClear,
  className,
}: SearchInputProps) {
  const [internalValue, setInternalValue] = useState(defaultValue);
  const [focused, setFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const isControlled = value !== undefined;
  const currentValue = isControlled ? value : internalValue;
  const isFilled = currentValue.length > 0;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = e.target.value;
    if (!isControlled) setInternalValue(v);
    onChange?.(v);
  };

  const handleClear = () => {
    if (!isControlled) setInternalValue("");
    onChange?.("");
    onClear?.();
    inputRef.current?.focus();
  };

  const handleSubmit = () => {
    onSubmit?.(currentValue);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSubmit();
    }
  };

  const classes = [
    "gap-search-input",
    focused && "gap-search-input--active",
    isFilled && "gap-search-input--filled",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes}>
      <input
        ref={inputRef}
        type="search"
        className="gap-search-input-field"
        value={currentValue}
        placeholder={placeholder}
        onChange={handleChange}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        onKeyDown={handleKeyDown}
        aria-label={placeholder}
      />
      {isFilled && (
        <div className="gap-search-input-actions">
          <button
            type="button"
            className="gap-search-input-clear"
            onClick={handleClear}
          >
            Clear
          </button>
          <span className="gap-search-input-divider" aria-hidden="true" />
        </div>
      )}
      <button
        type="button"
        className="gap-search-input-icon"
        aria-label="Search"
        onClick={handleSubmit}
      >
        <SearchIcon />
      </button>
    </div>
  );
}
