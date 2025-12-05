"use client";

import { useState, useEffect, useMemo, useCallback } from "react";
import { useAnomalies } from "@/entities/anomaly";
import { useCaptureAnomaly } from "@/features/capture-anomaly";
import { useAnomalyUpdates } from "@/features/monitor-anomalies";
import { AnomalyList } from "@/widgets/anomaly-list";
import { useNotifications } from "@/shared";
import { DebugPanel } from "./debug-panel";
import styles from "./monitoring-dashboard.module.scss";

/**
 * Formats timestamp as relative time (e.g., "2 seconds ago")
 */
function formatRelativeTime(timestamp: number): string {
  const seconds = Math.floor((Date.now() - timestamp) / 1000);
  if (seconds < 10) return "just now";
  if (seconds < 60) return `${seconds} seconds ago`;
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes} minute${minutes > 1 ? "s" : ""} ago`;
  const hours = Math.floor(minutes / 60);
  return `${hours} hour${hours > 1 ? "s" : ""} ago`;
}

export function MonitoringDashboard() {
  const { data: anomalies = [], isLoading, error } = useAnomalies();
  const { addNotification } = useNotifications();
  const [lastUpdate, setLastUpdate] = useState<number>(Date.now());
  const [isConnected, setIsConnected] = useState(true);

  const captureMutation = useCaptureAnomaly({
    onError: (errorMessage) => {
      addNotification(errorMessage, "error");
    },
    onSuccess: () => {
      addNotification("Anomaly captured successfully!", "success");
    },
  });

  // Memoize update handlers (must be defined before useAnomalyUpdates)
  const handleUpdate = useCallback(() => {
    setLastUpdate(Date.now());
  }, []);

  const handleConnectionChange = useCallback((connected: boolean) => {
    setIsConnected(connected);
  }, []);

  // Track updates from SSE
  useAnomalyUpdates({
    onUpdate: handleUpdate,
    onConnectionChange: handleConnectionChange,
  });

  // Memoize formatted time to prevent unnecessary recalculations
  const formattedTime = useMemo(
    () => formatRelativeTime(lastUpdate),
    [lastUpdate]
  );

  // Update relative time display
  useEffect(() => {
    const interval = setInterval(() => {
      // Only update if more than 1 second has passed
      const now = Date.now();
      if (now - lastUpdate >= 1000) {
        setLastUpdate(now);
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [lastUpdate]);

  // Memoize capture handler to prevent unnecessary re-renders
  const handleCapture = useCallback(
    (id: string) => {
      captureMutation.mutate(id);
    },
    [captureMutation]
  );

  if (error) {
    return (
      <div className={styles.errorContainer}>
        <p className={styles.errorMessage}>
          Failed to load anomalies: {error.message}
        </p>
      </div>
    );
  }

  return (
    <div className={styles.dashboard}>
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <h1 className={styles.title}>Spiritual Energy Monitoring</h1>
          <p className={styles.subtitle}>
            Real-time anomaly detection and capture system
          </p>
          <div className={styles.statusBar}>
            {isConnected && (
              <div className={styles.liveIndicator}>
                <span className={styles.liveDot} aria-hidden="true" />
                <span>Live</span>
              </div>
            )}
            <span className={styles.lastUpdate}>
              Last update: {formattedTime}
            </span>
          </div>
        </div>
      </header>
      <main className={styles.main}>
        <AnomalyList
          anomalies={anomalies}
          onCapture={handleCapture}
          isLoading={isLoading}
          error={error}
          onRetry={() => window.location.reload()}
        />
      </main>
      <DebugPanel sseConnected={isConnected} lastUpdate={lastUpdate} />
    </div>
  );
}

