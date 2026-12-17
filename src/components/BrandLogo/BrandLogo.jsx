import { useId } from "react";
import "./BrandLogo.css";
export function BrandMark({
  surface = "dark",
  className = "brand-logo__mark-default"
}) {
  const uid = useId().replace(/:/g, "");
  const archGradId = `qha-arch-${uid}`;
  const sunGradId = `qha-sun-${uid}`;
  const isDarkSurface = surface === "dark";
  const archStroke = isDarkSurface ? "var(--gold-2)" : "var(--gold)";
  const pageLeftFill = "#FFFDF7";
  const pageRightFill = isDarkSurface ? "#ECF7F1" : "#F0F9F4";
  return <svg
    viewBox="0 0 48 48"
    fill="none"
    className={className}
    aria-hidden="true"
  >
      <defs>
        <linearGradient
    id={archGradId}
    x1="10"
    y1="4"
    x2="38"
    y2="43"
    gradientUnits="userSpaceOnUse"
  >
          <stop
    offset="0%"
    stopColor={isDarkSurface ? "#086349" : "#065F46"}
  />
          <stop
    offset="100%"
    stopColor={isDarkSurface ? "#032219" : "#04382A"}
  />
        </linearGradient>
        <linearGradient
    id={sunGradId}
    x1="16"
    y1="17"
    x2="32"
    y2="27"
    gradientUnits="userSpaceOnUse"
  >
          <stop offset="0%" stopColor="#F5E3A1" />
          <stop offset="100%" stopColor="#C9A227" />
        </linearGradient>
      </defs>

      {
    /* Outer pointed Islamic arch */
  }
      <path
    d="M24 3.2 C31.8 8.3 39.6 14.3 39.6 24.4 V38.5 C39.6 40.9 37.7 42.8 35.3 42.8 H12.7 C10.3 42.8 8.4 40.9 8.4 38.5 V24.4 C8.4 14.3 16.2 8.3 24 3.2 Z"
    fill={`url(#${archGradId})`}
    stroke={archStroke}
    strokeWidth="1.75"
  />

      {
    /* Subtle inner arch line for architectural depth */
  }
      <path
    d="M24 6.4 C30.3 10.7 36.6 15.6 36.6 24.2 V38 C36.6 39 35.8 39.8 34.8 39.8 H13.2 C12.2 39.8 11.4 39 11.4 38 V24.2 C11.4 15.6 17.7 10.7 24 6.4 Z"
    stroke={archStroke}
    strokeOpacity="0.32"
    strokeWidth="0.9"
  />

      {
    /* Geometric star-diamond apex */
  }
      <path
    d="M24 9.5 L26 12.1 L24 14.7 L22 12.1 Z"
    fill="#F1DD96"
  />

      {
    /* Rising golden horizon */
  }
      <path
    d="M16.6 25.8 A7.4 7.4 0 0 1 31.4 25.8 Z"
    fill={`url(#${sunGradId})`}
  />
      <line
    x1="13.2"
    y1="25.8"
    x2="34.8"
    y2="25.8"
    stroke="#F1DD96"
    strokeWidth="1.4"
    strokeLinecap="round"
  />

      {
    /* Symmetric open Quran pages */
  }
      <path
    d="M24 34.9 C21.2 33.1 17.1 32.5 13.4 33.2 V25.7 C17.1 25.1 21 26 24 28.4 Z"
    fill={pageLeftFill}
  />
      <path
    d="M24 34.9 C26.8 33.1 30.9 32.5 34.6 33.2 V25.7 C30.9 25.1 27 26 24 28.4 Z"
    fill={pageRightFill}
  />
      <line
    x1="24"
    y1="28.4"
    x2="24"
    y2="35.1"
    stroke="#064E3B"
    strokeWidth="1.25"
    strokeLinecap="round"
  />

      {
    /* Golden base arc (Rehal cradle) */
  }
      <path
    d="M12.6 35.6 Q24 39.3 35.4 35.6"
    stroke={archStroke}
    strokeWidth="1.75"
    strokeLinecap="round"
  />
    </svg>;
}
const SIZE_STYLES = {
  sm: {
    mark: "brand-logo__mark--sm",
    gap: "brand-logo__gap--sm",
    text: "brand-logo__size--sm"
  },
  md: {
    mark: "brand-logo__mark--md",
    gap: "brand-logo__gap--md",
    text: "brand-logo__size--md"
  },
  lg: {
    mark: "brand-logo__mark--lg",
    gap: "brand-logo__gap--lg",
    text: "brand-logo__size--lg"
  }
};
export function BrandLogo({
  variant = "horizontal",
  surface = "dark",
  size = "md",
  className = ""
}) {
  const styles = SIZE_STYLES[size];
  if (variant === "icon") {
    return <BrandMark
      surface={surface}
      className={`${styles.mark} brandlogo__utility-001 ${className}`}
    />;
  }
  const primaryText = surface === "dark" ? "brand-logo__primary--dark" : "brand-logo__primary--light";
  const accentText = surface === "dark" ? "brand-logo__accent--dark" : "brand-logo__accent--light";
  return <span
    className={`brandlogo__utility-002 ${styles.gap} ${className}`}
  >
      <BrandMark
    surface={surface}
    className={`${styles.mark} brandlogo__utility-001`}
  />
      <span
    className={`brandlogo__utility-003 font-display ${styles.text} ${primaryText}`}
  >
        Quran Horizon{" "}
        <span className={`brandlogo__utility-004 ${accentText}`}>Academy</span>
      </span>
    </span>;
}
