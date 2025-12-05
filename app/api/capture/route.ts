import { NextRequest, NextResponse } from "next/server";
import { CaptureRequestSchema, CaptureResponseSchema } from "@/shared/lib/zod/api.schema";
import { captureAnomaly } from "@/shared/lib/api/anomaly-store";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validatedRequest = CaptureRequestSchema.parse(body);

    const shouldError = Math.random() < 0.3;

    if (shouldError) {
      const errorResponse = CaptureResponseSchema.parse({
        success: false,
        error: "Capture squad failed to contain the anomaly",
      });
      return NextResponse.json(errorResponse, { status: 500 });
    }

    const capturedAnomaly = captureAnomaly(validatedRequest.id);

    if (!capturedAnomaly) {
      const errorResponse = CaptureResponseSchema.parse({
        success: false,
        error: "Anomaly not found or already captured",
      });
      return NextResponse.json(errorResponse, { status: 404 });
    }

    const successResponse = CaptureResponseSchema.parse({
      success: true,
      anomaly: capturedAnomaly,
    });

    return NextResponse.json(successResponse);
  } catch (error) {
    if (error instanceof Error && error.name === "ZodError") {
      return NextResponse.json(
        { success: false, error: "Invalid request data" },
        { status: 400 }
      );
    }
    return NextResponse.json(
      { success: false, error: "Internal server error" },
      { status: 500 }
    );
  }
}

