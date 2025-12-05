import { NextRequest } from "next/server";
import {
  getAnomaliesState,
  updateAnomalyThreatLevel,
} from "@/shared/lib/api/anomaly-store";
import { ThreatLevel } from "@/shared/lib/zod/anomaly.schema";

const threatLevels: ThreatLevel[] = ["Low", "Medium", "High", "Critical"];

export async function GET(request: NextRequest) {
  const encoder = new TextEncoder();

  const stream = new ReadableStream({
    async start(controller) {
      const sendUpdate = () => {
        try {
          const anomalies = getAnomaliesState();
          const activeAnomalies = anomalies.filter((a) => a.status === "Active");

          if (activeAnomalies.length > 0) {
            const randomAnomaly =
              activeAnomalies[
                Math.floor(Math.random() * activeAnomalies.length)
              ];
            const currentLevelIndex = threatLevels.indexOf(
              randomAnomaly.threatLevel
            );
            const newLevelIndex =
              (currentLevelIndex + 1) % threatLevels.length;
            const newThreatLevel = threatLevels[newLevelIndex];

            updateAnomalyThreatLevel(randomAnomaly.id, newThreatLevel);

            const data = JSON.stringify({
              id: randomAnomaly.id,
              threatLevel: newThreatLevel,
            });

            controller.enqueue(
              encoder.encode(`data: ${data}\n\n`)
            );
          }
        } catch (error) {
          console.error("SSE error:", error);
        }
      };

      const interval = setInterval(sendUpdate, 5000);

      request.signal.addEventListener("abort", () => {
        clearInterval(interval);
        controller.close();
      });
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    },
  });
}

