import { z } from "zod";
import { AnomalySchema } from "./anomaly.schema";

export const AnomaliesResponseSchema = z.object({
  anomalies: z.array(AnomalySchema),
});

export const CaptureRequestSchema = z.object({
  id: z.string(),
});

export const CaptureResponseSchema = z.object({
  success: z.boolean(),
  anomaly: AnomalySchema.optional(),
  error: z.string().optional(),
});

export type AnomaliesResponse = z.infer<typeof AnomaliesResponseSchema>;
export type CaptureRequest = z.infer<typeof CaptureRequestSchema>;
export type CaptureResponse = z.infer<typeof CaptureResponseSchema>;

