import React, { useRef, useState, useCallback, useEffect } from "react";

export interface RangeSliderProps {
  min: number;
  max: number;
  low?: number;
  high?: number;
  defaultLow?: number;
  defaultHigh?: number;
  step?: number;
  onChange?: (low: number, high: number) => void;
  "aria-label"?: string;
  className?: string;
}

export function RangeSlider({
  min,
  max,
  low,
  high,
  defaultLow,
  defaultHigh,
  step = 1,
  onChange,
  "aria-label": ariaLabel = "Range",
  className,
}: RangeSliderProps) {
  const [internalLow, setInternalLow] = useState(defaultLow ?? min);
  const [internalHigh, setInternalHigh] = useState(defaultHigh ?? max);

  const isControlled = low !== undefined && high !== undefined;
  const currentLow = isControlled ? low : internalLow;
  const currentHigh = isControlled ? high : internalHigh;

  const trackRef = useRef<HTMLDivElement>(null);

  const pctLow = ((currentLow - min) / (max - min)) * 100;
  const pctHigh = ((currentHigh - min) / (max - min)) * 100;

  const update = useCallback(
    (nextLow: number, nextHigh: number) => {
      if (!isControlled) {
        setInternalLow(nextLow);
        setInternalHigh(nextHigh);
      }
      onChange?.(nextLow, nextHigh);
    },
    [isControlled, onChange],
  );

  const handleLowChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = Math.min(Number(e.target.value), currentHigh - step);
    update(v, currentHigh);
  };

  const handleHighChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = Math.max(Number(e.target.value), currentLow + step);
    update(currentLow, v);
  };

  useEffect(() => {
    if (isControlled) return;
    if (defaultLow !== undefined) setInternalLow(defaultLow);
    if (defaultHigh !== undefined) setInternalHigh(defaultHigh);
  }, [defaultLow, defaultHigh, isControlled]);

  const classes = ["gap-range-slider", className].filter(Boolean).join(" ");

  return (
    <div className={classes} aria-label={ariaLabel}>
      <div className="gap-range-slider-track" ref={trackRef}>
        <div
          className="gap-range-slider-fill"
          style={{ left: `${pctLow}%`, right: `${100 - pctHigh}%` }}
        />
      </div>
      <input
        type="range"
        className="gap-range-slider-input gap-range-slider-input--low"
        min={min}
        max={max}
        step={step}
        value={currentLow}
        onChange={handleLowChange}
        aria-label="Minimum value"
      />
      <input
        type="range"
        className="gap-range-slider-input gap-range-slider-input--high"
        min={min}
        max={max}
        step={step}
        value={currentHigh}
        onChange={handleHighChange}
        aria-label="Maximum value"
      />
    </div>
  );
}

export interface PriceFilterProps {
  min: number;
  max: number;
  low?: number;
  high?: number;
  defaultLow?: number;
  defaultHigh?: number;
  step?: number;
  onChange?: (low: number, high: number) => void;
  onReset?: () => void;
  className?: string;
}

export function PriceFilter({
  min,
  max,
  low,
  high,
  defaultLow,
  defaultHigh,
  step = 1,
  onChange,
  onReset,
  className,
}: PriceFilterProps) {
  const [internalLow, setInternalLow] = useState(defaultLow ?? min);
  const [internalHigh, setInternalHigh] = useState(defaultHigh ?? max);

  const isControlled = low !== undefined && high !== undefined;
  const currentLow = isControlled ? low : internalLow;
  const currentHigh = isControlled ? high : internalHigh;

  const handleSliderChange = (nextLow: number, nextHigh: number) => {
    if (!isControlled) {
      setInternalLow(nextLow);
      setInternalHigh(nextHigh);
    }
    onChange?.(nextLow, nextHigh);
  };

  const handleMinInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = Number(e.target.value);
    if (!Number.isNaN(v)) {
      const clamped = Math.min(Math.max(v, min), currentHigh - step);
      if (!isControlled) setInternalLow(clamped);
      onChange?.(clamped, currentHigh);
    }
  };

  const handleMaxInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = Number(e.target.value);
    if (!Number.isNaN(v)) {
      const clamped = Math.max(Math.min(v, max), currentLow + step);
      if (!isControlled) setInternalHigh(clamped);
      onChange?.(currentLow, clamped);
    }
  };

  const handleReset = () => {
    if (!isControlled) {
      setInternalLow(min);
      setInternalHigh(max);
    }
    onReset?.();
  };

  const classes = ["gap-price-filter", className].filter(Boolean).join(" ");

  return (
    <div className={classes}>
      <div className="gap-price-filter-slider">
        <RangeSlider
          min={min}
          max={max}
          low={currentLow}
          high={currentHigh}
          step={step}
          onChange={handleSliderChange}
          aria-label="Price range"
        />
      </div>
      <div className="gap-price-filter-inputs">
        <div className="gap-price-filter-field">
          <div className="gap-price-filter-field-box">
            <input
              type="number"
              className="gap-price-filter-input"
              value={currentLow}
              onChange={handleMinInput}
              min={min}
              max={currentHigh - step}
              aria-label="Minimum price"
            />
          </div>
          <span className="gap-price-filter-label">Min</span>
        </div>
        <div className="gap-price-filter-field">
          <div className="gap-price-filter-field-box">
            <input
              type="number"
              className="gap-price-filter-input"
              value={currentHigh}
              onChange={handleMaxInput}
              min={currentLow + step}
              max={max}
              aria-label="Maximum price"
            />
          </div>
          <span className="gap-price-filter-label">Max</span>
        </div>
      </div>
      {onReset && (
        <button
          type="button"
          className="gap-price-filter-reset"
          onClick={handleReset}
        >
          Reset
        </button>
      )}
    </div>
  );
}
