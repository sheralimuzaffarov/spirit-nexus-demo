"use client";

import { useEffect, useRef } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { SSEClient, type SSEEvent } from "@/shared";
import { logger } from "@/shared/lib/logger";
import type { Anomaly, ThreatLevel } from "@/shared";

interface UseAnomalyUpdatesOptions {
  onUpdate?: () => void;
  onConnectionChange?: (connected: boolean) => void;
}

/**
 * Hook for subscribing to real-time anomaly updates via SSE
 * Updates TanStack Query cache when threat levels change
 */
export function useAnomalyUpdates(options?: UseAnomalyUpdatesOptions) {
  const queryClient = useQueryClient();
  const sseClientRef = useRef<SSEClient | null>(null);
  const isConnectedRef = useRef(true);

  useEffect(() => {
    const handleMessage = (data: SSEEvent) => {
      logger.logSSE("Message received", data);
      if (data.id && data.threatLevel) {
        // Optimize: Only update if the threat level actually changed
        queryClient.setQueryData<Anomaly[]>(["anomalies"], (old) => {
          if (!old) return old;
          const updated = old.map((anomaly) => {
            if (anomaly.id === data.id && anomaly.threatLevel !== data.threatLevel) {
              logger.logSSE(`Threat level updated for ${anomaly.name}`, {
                from: anomaly.threatLevel,
                to: data.threatLevel,
              });
              return { ...anomaly, threatLevel: data.threatLevel as ThreatLevel };
            }
            return anomaly;
          });
          // Only trigger update callback if something actually changed
          const hasChanges = old.some(
            (anomaly, index) => anomaly.threatLevel !== updated[index]?.threatLevel
          );
          if (hasChanges) {
            options?.onUpdate?.();
          }
          return updated;
        });
      }
    };

    const handleError = (error: Event) => {
      logger.logSSE("Connection error", error);
      if (isConnectedRef.current) {
        isConnectedRef.current = false;
        options?.onConnectionChange?.(false);
      }
    };

    const client = new SSEClient("/api/sse", handleMessage, handleError);
    logger.logSSE("Connecting to SSE endpoint");
    client.connect();
    sseClientRef.current = client;
    isConnectedRef.current = true;
    options?.onConnectionChange?.(true);
    logger.logSSE("SSE connection established");

    return () => {
      client.close();
      isConnectedRef.current = false;
      options?.onConnectionChange?.(false);
    };
  }, [queryClient, options]);
}

