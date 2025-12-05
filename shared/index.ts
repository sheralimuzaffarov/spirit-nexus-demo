/**
 * Shared layer public API
 * Exports only public interfaces that other layers can use
 */

// UI Components
export { QueryProvider } from "./ui/providers/query-provider";
export { NotificationContainer } from "./ui/notification/notification";
export { NotificationProvider, useNotifications } from "./lib/notification-store";

// Libraries
export { queryClient } from "./lib/react-query";
export { SSEClient } from "./lib/sse-client";
export type { SSEEvent } from "./lib/sse-client";

// Design tokens
export {
  spacing,
  borderRadius,
  shadows,
  threatColors,
  statusColors,
  gradients,
  textColors,
  animationDuration,
  easing,
} from "./lib/design-tokens";

// Constants
export {
  API_TIMEOUT,
  SSE_RECONNECT_DELAY,
  SSE_MAX_RECONNECT_ATTEMPTS,
  SSE_UPDATE_INTERVAL,
  CAPTURE_ERROR_PROBABILITY,
  NOTIFICATION_DURATION,
  ANIMATION_DURATION,
  CARD_STAGGER_DELAY,
  THREAT_PULSE_DURATION,
  STATUS_PULSE_DURATION,
  BREAKPOINTS,
  GRID_COLUMNS,
} from "./lib/constants";

// Zod schemas
export {
  ThreatLevelSchema,
  AnomalyStatusSchema,
  AnomalySchema,
  type ThreatLevel,
  type AnomalyStatus,
  type Anomaly,
} from "./lib/zod/anomaly.schema";

export {
  AnomaliesResponseSchema,
  CaptureRequestSchema,
  CaptureResponseSchema,
  type AnomaliesResponse,
  type CaptureRequest,
  type CaptureResponse,
} from "./lib/zod/api.schema";

