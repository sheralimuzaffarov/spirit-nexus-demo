"use client";

import { useMemo } from "react";
import type { Anomaly } from "@/shared";
import { AnomalyCard } from "@/entities/anomaly";
import { SkeletonCard } from "@/shared/ui/skeleton/skeleton-card";
import { EmptyState } from "@/shared/ui/empty-state/empty-state";
import styles from "./anomaly-list.module.scss";

interface AnomalyListProps {
  anomalies: Anomaly[];
  onCapture?: (id: string) => void;
  isLoading?: boolean;
  error?: Error | null;
  onRetry?: () => void;
}

/**
 * AnomalyList component
 * Displays a grid of anomaly cards with loading, empty, and error states
 */
export function AnomalyList({
  anomalies,
  onCapture,
  isLoading = false,
  error = null,
  onRetry,
}: AnomalyListProps) {
  // Memoize sorted anomalies to prevent unnecessary re-renders
  const sortedAnomalies = useMemo(() => {
    return [...anomalies].sort((a, b) => {
      const threatOrder = { Critical: 0, High: 1, Medium: 2, Low: 3 };
      return threatOrder[a.threatLevel] - threatOrder[b.threatLevel];
    });
  }, [anomalies]);

  if (error) {
    return (
      <div className={styles.container}>
        <div className={styles.errorContainer}>
          <EmptyState
            icon="⚠️"
            title="Failed to load anomalies"
            message={error.message}
          />
          {onRetry && (
            <button
              className={styles.retryButton}
              onClick={onRetry}
              aria-label="Retry loading anomalies"
            >
              Try Again
            </button>
          )}
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className={styles.container}>
        {Array.from({ length: 6 }).map((_, index) => (
          <SkeletonCard key={index} />
        ))}
      </div>
    );
  }

  if (sortedAnomalies.length === 0) {
    return (
      <div className={styles.container}>
        <div className={styles.emptyContainer}>
          <EmptyState
            icon="🔍"
            title="No anomalies detected"
            message="All spiritual energy readings are within normal parameters."
          />
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      {sortedAnomalies.map((anomaly, index) => (
        <AnomalyCard
          key={anomaly.id}
          anomaly={anomaly}
          onCapture={onCapture}
          index={index}
        />
      ))}
    </div>
  );
}

