import { NextResponse } from "next/server";
import { AnomaliesResponseSchema } from "@/shared/lib/zod/api.schema";
import { getAnomaliesState } from "@/shared/lib/api/anomaly-store";

export async function GET() {
  try {
    const anomalies = getAnomaliesState();
    const response = AnomaliesResponseSchema.parse({
      anomalies,
    });
    return NextResponse.json(response);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch anomalies" },
      { status: 500 }
    );
  }
}

