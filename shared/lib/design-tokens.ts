/**
 * Design tokens for the monitoring dashboard
 * Provides consistent spacing, colors, shadows, and other design values
 */

// Spacing scale (4/8/12/16/24/32px)
export const spacing = {
  xs: "4px",
  sm: "8px",
  md: "12px",
  lg: "16px",
  xl: "24px",
  xxl: "32px",
} as const;

// Border radius scale
export const borderRadius = {
  sm: "4px",
  md: "6px",
  lg: "8px",
  xl: "12px",
  full: "9999px",
} as const;

// Shadow presets (elevation levels)
export const shadows = {
  sm: "0 1px 2px rgba(0, 0, 0, 0.05)",
  md: "0 2px 8px rgba(0, 0, 0, 0.1)",
  lg: "0 4px 12px rgba(0, 0, 0, 0.15)",
  xl: "0 8px 24px rgba(0, 0, 0, 0.2)",
  glow: "0 0 16px rgba(0, 0, 0, 0.3)",
} as const;

// Threat level colors (WCAG AA compliant)
export const threatColors = {
  Low: {
    background: "#d4edda",
    text: "#155724",
    border: "#c3e6cb",
    glow: "rgba(21, 87, 36, 0.2)",
  },
  Medium: {
    background: "#fff3cd",
    text: "#856404",
    border: "#ffeaa7",
    glow: "rgba(133, 100, 4, 0.2)",
  },
  High: {
    background: "#f8d7da",
    text: "#721c24",
    border: "#f5c6cb",
    glow: "rgba(114, 28, 36, 0.3)",
  },
  Critical: {
    background: "#721c24",
    text: "#ffffff",
    border: "#5a1519",
    glow: "rgba(114, 28, 36, 0.6)",
  },
} as const;

// Status colors
export const statusColors = {
  Active: {
    background: "#d4edda",
    text: "#155724",
  },
  Captured: {
    background: "#e2e3e5",
    text: "#383d41",
  },
} as const;

// Background gradients
export const gradients = {
  primary: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
  card: "linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%)",
} as const;

// Text colors
export const textColors = {
  primary: "#1a1a1a",
  secondary: "#666666",
  tertiary: "#999999",
  inverse: "#ffffff",
} as const;

// Animation durations
export const animationDuration = {
  fast: "150ms",
  normal: "200ms",
  slow: "300ms",
  slower: "500ms",
} as const;

// Animation easing
export const easing = {
  easeIn: "cubic-bezier(0.4, 0, 1, 1)",
  easeOut: "cubic-bezier(0, 0, 0.2, 1)",
  easeInOut: "cubic-bezier(0.4, 0, 0.2, 1)",
} as const;

