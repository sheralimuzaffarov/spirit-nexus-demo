"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { captureAnomalyById } from "@/entities/anomaly";
import { logger } from "@/shared/lib/logger";
import type { Anomaly } from "@/shared";

interface UseCaptureAnomalyOptions {
  onError?: (error: string) => void;
  onSuccess?: () => void;
}

/**
 * Hook for capturing anomalies with optimistic updates
 * Provides loading state, error handling, and automatic cache management
 */
export function useCaptureAnomaly(options?: UseCaptureAnomalyOptions) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: captureAnomalyById,
    onMutate: async (id: string) => {
      logger.logMutation("Capture initiated", { id });
      // Cancel outgoing refetches to avoid overwriting optimistic update
      await queryClient.cancelQueries({ queryKey: ["anomalies"] });

      // Snapshot previous value for rollback
      const previousAnomalies = queryClient.getQueryData<Anomaly[]>([
        "anomalies",
      ]);

      // Optimistically update to "Capturing..." state
      queryClient.setQueryData<Anomaly[]>(["anomalies"], (old) => {
        if (!old) return old;
        return old.map((anomaly) =>
          anomaly.id === id && anomaly.status === "Active"
            ? { ...anomaly, status: "Captured" as const }
            : anomaly
        );
      });

      return { previousAnomalies, capturingId: id };
    },
    onError: (error: Error, id: string, context) => {
      logger.logMutation("Capture failed", { id, error: error.message });
      // Rollback on error
      if (context?.previousAnomalies) {
        queryClient.setQueryData(["anomalies"], context.previousAnomalies);
      }
      options?.onError?.(error.message);
    },
    onSuccess: () => {
      logger.logMutation("Capture succeeded");
      options?.onSuccess?.();
    },
    onSettled: () => {
      // Invalidate to ensure fresh data
      queryClient.invalidateQueries({ queryKey: ["anomalies"] });
    },
  });
}

