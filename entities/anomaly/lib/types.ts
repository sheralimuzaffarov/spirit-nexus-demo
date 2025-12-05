/**
 * Domain types for the Anomaly entity
 * These types represent the business domain concepts
 */

import type { Anomaly, ThreatLevel, AnomalyStatus } from "@/shared";

/**
 * Anomaly entity domain type
 * Represents a spiritual energy anomaly detected in the system
 */
export type AnomalyEntity = Anomaly;

/**
 * Threat level domain type
 * Represents the severity of an anomaly
 */
export type ThreatLevelEntity = ThreatLevel;

/**
 * Anomaly status domain type
 * Represents the current state of an anomaly
 */
export type AnomalyStatusEntity = AnomalyStatus;

/**
 * Anomaly card display props
 * Used for rendering anomaly information in UI
 */
export interface AnomalyCardDisplayProps {
  name: string;
  threatLevel: ThreatLevel;
  location: string;
  status: AnomalyStatus;
}

/**
 * Anomaly update event
 * Represents a real-time update to an anomaly
 */
export interface AnomalyUpdateEvent {
  id: string;
  threatLevel?: ThreatLevel;
  status?: AnomalyStatus;
  timestamp: number;
}

