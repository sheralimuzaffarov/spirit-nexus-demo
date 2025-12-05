import type {
  AnomaliesResponse,
  CaptureRequest,
  CaptureResponse,
  Anomaly,
} from "@/shared";

export async function fetchAnomalies(): Promise<Anomaly[]> {
  const response = await fetch("/api/anomalies");
  if (!response.ok) {
    throw new Error("Failed to fetch anomalies");
  }
  const data: AnomaliesResponse = await response.json();
  return data.anomalies;
}

export async function captureAnomalyById(
  id: string
): Promise<CaptureResponse> {
  const requestBody: CaptureRequest = { id };
  const response = await fetch("/api/capture", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(requestBody),
  });

  if (!response.ok) {
    const errorData: CaptureResponse = await response.json();
    throw new Error(errorData.error || "Failed to capture anomaly");
  }

  return response.json();
}

