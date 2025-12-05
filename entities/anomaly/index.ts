/**
 * Anomaly entity public API
 * Exports only public interfaces that other layers can use
 */

// Types
export type {
  AnomalyEntity,
  ThreatLevelEntity,
  AnomalyStatusEntity,
  AnomalyCardDisplayProps,
  AnomalyUpdateEvent,
} from "./lib/types";

// UI Components
export { AnomalyCard } from "./ui/anomaly-card/anomaly-card";

// Model hooks
export { useAnomalies } from "./model/use-anomalies";

// API functions
export { fetchAnomalies, captureAnomalyById } from "./api/anomaly-api";

