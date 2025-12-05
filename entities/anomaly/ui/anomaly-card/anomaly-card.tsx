"use client";

import { memo, useEffect, useState } from "react";
import type { Anomaly } from "@/shared";
import { threatColors, THREAT_PULSE_DURATION } from "@/shared";
import styles from "./anomaly-card.module.scss";

interface AnomalyCardProps {
  anomaly: Anomaly;
  onCapture?: (id: string) => void;
  isUpdating?: boolean;
  index?: number;
}

/**
 * AnomalyCard component
 * Displays anomaly information with threat level indicators and capture functionality
 */
function AnomalyCardComponent({
  anomaly,
  onCapture,
  isUpdating = false,
  index = 0,
}: AnomalyCardProps) {
  const [isThreatChanging, setIsThreatChanging] = useState(false);
  const [previousThreatLevel, setPreviousThreatLevel] = useState(
    anomaly.threatLevel
  );

  // Detect threat level changes and trigger pulse animation
  useEffect(() => {
    if (previousThreatLevel !== anomaly.threatLevel) {
      setIsThreatChanging(true);
      setPreviousThreatLevel(anomaly.threatLevel);
      const timer = setTimeout(() => {
        setIsThreatChanging(false);
      }, THREAT_PULSE_DURATION);
      return () => clearTimeout(timer);
    }
  }, [anomaly.threatLevel, previousThreatLevel]);

  const getThreatLevelClass = (level: Anomaly["threatLevel"]) => {
    return styles[`threat-${level.toLowerCase()}`];
  };

  const isCritical = anomaly.threatLevel === "Critical";
  const isHigh = anomaly.threatLevel === "High";
  const hasGradientBorder = isCritical || isHigh;
  const isActive = anomaly.status === "Active";

  return (
    <div
      className={`${styles.card} ${isUpdating ? styles.updating : ""} ${
        isThreatChanging ? styles.threatChanging : ""
      } ${hasGradientBorder ? styles.gradientBorder : ""} ${
        isCritical ? styles.criticalGlow : ""
      }`}
      data-index={index}
      role="article"
      aria-label={`Anomaly ${anomaly.name} with ${anomaly.threatLevel} threat level in ${anomaly.location}`}
    >
      <div className={styles.header}>
        <h3 className={styles.name}>{anomaly.name}</h3>
        <span
          className={`${styles.threatLevel} ${getThreatLevelClass(
            anomaly.threatLevel
          )} ${isThreatChanging ? styles.pulse : ""}`}
          aria-label={`Threat level: ${anomaly.threatLevel}`}
        >
          {anomaly.threatLevel}
        </span>
      </div>
      <div className={styles.body}>
        <div className={styles.location}>
          <span className={styles.label}>Location:</span>
          <span className={styles.value}>{anomaly.location}</span>
        </div>
        <div className={styles.status}>
          <span className={styles.label}>Status:</span>
          <span
            className={`${styles.statusBadge} ${
              isActive ? styles.statusActive : styles.statusCaptured
            } ${isActive ? styles.statusPulse : ""}`}
            aria-label={`Status: ${anomaly.status}`}
          >
            {isActive && <span className={styles.statusIndicator} />}
            {anomaly.status}
          </span>
        </div>
      </div>
      {isActive && onCapture && (
        <div className={styles.footer}>
          <button
            className={styles.captureButton}
            onClick={() => onCapture(anomaly.id)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onCapture(anomaly.id);
              }
            }}
            disabled={isUpdating}
            aria-label={`Capture ${anomaly.name} anomaly in ${anomaly.location}`}
            aria-busy={isUpdating}
            aria-describedby={`anomaly-${anomaly.id}-description`}
          >
            {isUpdating && <span className={styles.spinner} aria-hidden="true" />}
            <span id={`anomaly-${anomaly.id}-description`}>
              {isUpdating ? "Capturing..." : "Capture"}
            </span>
          </button>
        </div>
      )}
    </div>
  );
}

export const AnomalyCard = memo(AnomalyCardComponent);
