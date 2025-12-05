/**
 * Application constants
 * Centralized configuration values and magic numbers
 */

// API configuration
export const API_TIMEOUT = 10000; // 10 seconds
export const SSE_RECONNECT_DELAY = 1000; // 1 second
export const SSE_MAX_RECONNECT_ATTEMPTS = 5;

// Real-time update interval
export const SSE_UPDATE_INTERVAL = 5000; // 5 seconds

// Capture error probability (30%)
export const CAPTURE_ERROR_PROBABILITY = 0.3;

// Notification auto-dismiss duration
export const NOTIFICATION_DURATION = 5000; // 5 seconds

// Animation durations (in milliseconds)
export const ANIMATION_DURATION = {
  FAST: 150,
  NORMAL: 200,
  SLOW: 300,
  SLOWER: 500,
} as const;

// Card appearance animation delay (stagger)
export const CARD_STAGGER_DELAY = 50; // milliseconds

// Threat level change pulse duration
export const THREAT_PULSE_DURATION = 600; // milliseconds

// Status pulse animation duration
export const STATUS_PULSE_DURATION = 2000; // 2 seconds

// Breakpoints (in pixels)
export const BREAKPOINTS = {
  MOBILE: 768,
  TABLET: 1024,
  DESKTOP: 1280,
} as const;

// Grid column counts
export const GRID_COLUMNS = {
  MOBILE: 1,
  TABLET: 2,
  DESKTOP: 3,
  DESKTOP_LARGE: 4,
} as const;

