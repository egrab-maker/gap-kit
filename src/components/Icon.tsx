import React from "react";

export type IconName =
  | "alert-circle"
  | "bag"
  | "checkmark-filled"
  | "checkmark-outlined"
  | "chevron-left"
  | "chevron-right"
  | "chevron-down"
  | "chevron-up"
  | "email-outlined"
  | "filter"
  | "fire"
  | "info"
  | "info-circle"
  | "loader"
  | "location-filled"
  | "location-outlined"
  | "menu"
  | "pause"
  | "phone"
  | "play"
  | "profile"
  | "quickadd"
  | "search"
  | "show"
  | "star-empty"
  | "star-filled"
  | "star-half"
  | "swatch"
  | "volume-off"
  | "volume-on"
  | "x";

export type IconSize = 12 | 16 | 24 | 32;

export interface IconProps {
  name: IconName;
  size?: IconSize;
  color?: "dark" | "light";
  className?: string;
  "aria-label"?: string;
}

const paths: Record<IconName, React.ReactNode> = {
  x: (
    <path
      d="M13.3 0L7 6.3L0.7 0L0 0.7L6.3 7L0 13.3L0.7 14L7 7.7L13.3 14L14 13.3L7.7 7L14 0.7L13.3 0Z"
      fill="currentColor"
    />
  ),
  "chevron-left": (
    <path
      d="M8 0L0 7L8 14"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    />
  ),
  "chevron-right": (
    <path
      d="M0 0L8 7L0 14"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    />
  ),
  "chevron-down": (
    <path
      d="M0 0L7 8L14 0"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    />
  ),
  "chevron-up": (
    <path
      d="M0 8L7 0L14 8"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    />
  ),
  search: (
    <>
      <circle
        cx="6"
        cy="6"
        r="5.25"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <line
        x1="10"
        y1="10"
        x2="14"
        y2="14"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </>
  ),
  menu: (
    <>
      <line x1="0" y1="1" x2="14" y2="1" stroke="currentColor" strokeWidth="1.5" />
      <line x1="0" y1="7" x2="14" y2="7" stroke="currentColor" strokeWidth="1.5" />
      <line x1="0" y1="13" x2="14" y2="13" stroke="currentColor" strokeWidth="1.5" />
    </>
  ),
  bag: (
    <>
      <path
        d="M2 5L0 14H14L12 5H2Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M4 5V3C4 1.34 5.34 0 7 0C8.66 0 10 1.34 10 3V5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
      />
    </>
  ),
  profile: (
    <>
      <circle
        cx="7"
        cy="4"
        r="3.25"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M0.5 14C0.5 11 3.4 8.5 7 8.5C10.6 8.5 13.5 11 13.5 14"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </>
  ),
  "checkmark-outlined": (
    <path
      d="M1 7.5L5 12L13 2"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  "checkmark-filled": (
    <>
      <circle cx="7" cy="7" r="7" fill="currentColor" />
      <path
        d="M4 7L6.5 9.5L10 4.5"
        fill="none"
        stroke="var(--color-white, #fff)"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>
  ),
  filter: (
    <>
      <line x1="0" y1="2.5" x2="14" y2="2.5" stroke="currentColor" strokeWidth="1.2" />
      <line x1="0" y1="7" x2="14" y2="7" stroke="currentColor" strokeWidth="1.2" />
      <line x1="0" y1="11.5" x2="14" y2="11.5" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="4" cy="2.5" r="1.5" fill="currentColor" />
      <circle cx="10" cy="7" r="1.5" fill="currentColor" />
      <circle cx="6" cy="11.5" r="1.5" fill="currentColor" />
    </>
  ),
  play: (
    <path d="M1 0.5V13.5L12 7L1 0.5Z" fill="currentColor" />
  ),
  pause: (
    <>
      <rect x="1" y="1" width="4" height="12" fill="currentColor" />
      <rect x="9" y="1" width="4" height="12" fill="currentColor" />
    </>
  ),
  info: (
    <>
      <circle
        cx="7"
        cy="7"
        r="6.25"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <line x1="7" y1="6" x2="7" y2="11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="7" cy="3.75" r="0.75" fill="currentColor" />
    </>
  ),
  "info-circle": (
    <>
      <circle cx="7" cy="7" r="7" fill="currentColor" />
      <line x1="7" y1="6" x2="7" y2="11" stroke="var(--color-white, #fff)" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="7" cy="3.75" r="0.75" fill="var(--color-white, #fff)" />
    </>
  ),
  "alert-circle": (
    <>
      <circle cx="7" cy="7" r="7" fill="currentColor" />
      <line x1="7" y1="3.5" x2="7" y2="8" stroke="var(--color-white, #fff)" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="7" cy="10.5" r="0.75" fill="var(--color-white, #fff)" />
    </>
  ),
  fire: (
    <path
      d="M5.5 0C5.5 0 3 3.5 3 6C3 7.38 3.62 8.5 4.5 9.2C3.9 8.2 4 6.5 5.5 4.5C5.5 4.5 6 7 7.5 8.5C9 10 8.5 11.5 7 12.5C9.5 12.5 11 10.5 11 8C11 4.5 7 2 5.5 0Z"
      fill="currentColor"
    />
  ),
  "star-filled": (
    <path
      d="M7 0L9.1 4.6L14 5.1L10.3 8.5L11.3 13.3L7 10.9L2.7 13.3L3.7 8.5L0 5.1L4.9 4.6L7 0Z"
      fill="currentColor"
    />
  ),
  "star-half": (
    <>
      <path
        d="M7 0L9.1 4.6L14 5.1L10.3 8.5L11.3 13.3L7 10.9L2.7 13.3L3.7 8.5L0 5.1L4.9 4.6L7 0Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path
        d="M7 0L7 10.9L2.7 13.3L3.7 8.5L0 5.1L4.9 4.6L7 0Z"
        fill="currentColor"
      />
    </>
  ),
  "star-empty": (
    <path
      d="M7 0L9.1 4.6L14 5.1L10.3 8.5L11.3 13.3L7 10.9L2.7 13.3L3.7 8.5L0 5.1L4.9 4.6L7 0Z"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
    />
  ),
  "email-outlined": (
    <>
      <rect
        x="0.5"
        y="1.5"
        width="13"
        height="11"
        rx="1"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M0.5 2.5L7 7.5L13.5 2.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
      />
    </>
  ),
  "location-outlined": (
    <path
      d="M7 0.5C4.24 0.5 2 2.74 2 5.5C2 9.5 7 13.5 7 13.5C7 13.5 12 9.5 12 5.5C12 2.74 9.76 0.5 7 0.5ZM7 7.5C5.9 7.5 5 6.6 5 5.5C5 4.4 5.9 3.5 7 3.5C8.1 3.5 9 4.4 9 5.5C9 6.6 8.1 7.5 7 7.5Z"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
    />
  ),
  "location-filled": (
    <path
      d="M7 0C4.24 0 2 2.24 2 5C2 9 7 14 7 14C7 14 12 9 12 5C12 2.24 9.76 0 7 0ZM7 7C5.9 7 5 6.1 5 5C5 3.9 5.9 3 7 3C8.1 3 9 3.9 9 5C9 6.1 8.1 7 7 7Z"
      fill="currentColor"
    />
  ),
  phone: (
    <path
      d="M4 0H2C0.9 0 0 0.9 0 2V12C0 13.1 0.9 14 2 14H4C5.1 14 6 13.1 6 12V2C6 0.9 5.1 0 4 0ZM3 13C2.45 13 2 12.55 2 12C2 11.45 2.45 11 3 11C3.55 11 4 11.45 4 12C4 12.55 3.55 13 3 13Z"
      fill="currentColor"
    />
  ),
  show: (
    <>
      <path
        d="M7 3C3 3 0.5 7 0.5 7C0.5 7 3 11 7 11C11 11 13.5 7 13.5 7C13.5 7 11 3 7 3Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <circle cx="7" cy="7" r="2" fill="currentColor" />
    </>
  ),
  swatch: (
    <circle cx="7" cy="7" r="6.25" fill="none" stroke="currentColor" strokeWidth="1.5" />
  ),
  loader: (
    <>
      <circle cx="2" cy="7" r="1.5" fill="currentColor" opacity="0.3" />
      <circle cx="7" cy="7" r="1.5" fill="currentColor" opacity="0.6" />
      <circle cx="12" cy="7" r="1.5" fill="currentColor" />
    </>
  ),
  quickadd: (
    <>
      <path
        d="M2 5L0 14H14L12 5H2Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M4 5V3C4 1.34 5.34 0 7 0C8.66 0 10 1.34 10 3V5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <line x1="7" y1="7.5" x2="7" y2="12.5" stroke="currentColor" strokeWidth="1.2" />
      <line x1="4.5" y1="10" x2="9.5" y2="10" stroke="currentColor" strokeWidth="1.2" />
    </>
  ),
  "volume-on": (
    <>
      <path d="M0 5V9H3L7 13V1L3 5H0Z" fill="currentColor" />
      <path
        d="M9.5 3.5C10.5 4.5 11 5.7 11 7C11 8.3 10.5 9.5 9.5 10.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </>
  ),
  "volume-off": (
    <>
      <path d="M0 5V9H3L7 13V1L3 5H0Z" fill="currentColor" />
      <line x1="10" y1="5" x2="14" y2="9" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="14" y1="5" x2="10" y2="9" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </>
  ),
};

const sizeMap: Record<IconSize, number> = {
  12: 12,
  16: 16,
  24: 24,
  32: 32,
};

export function Icon({
  name,
  size = 16,
  color = "dark",
  className,
  "aria-label": ariaLabel,
}: IconProps) {
  const px = sizeMap[size];
  const iconContent = paths[name];
  const colorValue =
    color === "dark"
      ? "var(--color-icon-default, #000)"
      : "var(--color-icon-inverse, #fff)";

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={px}
      height={px}
      viewBox="0 0 14 14"
      fill="none"
      style={{ color: colorValue }}
      className={className}
      role={ariaLabel ? "img" : "presentation"}
      aria-label={ariaLabel}
      aria-hidden={!ariaLabel}
    >
      {iconContent}
    </svg>
  );
}
