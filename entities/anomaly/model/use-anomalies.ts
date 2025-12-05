"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchAnomalies } from "../api/anomaly-api";
import type { Anomaly } from "@/shared";

export function useAnomalies() {
  return useQuery<Anomaly[], Error>({
    queryKey: ["anomalies"],
    queryFn: fetchAnomalies,
  });
}

