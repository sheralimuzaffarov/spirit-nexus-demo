import { z } from "zod";

export const ThreatLevelSchema = z.enum(["Low", "Medium", "High", "Critical"]);

export const AnomalyStatusSchema = z.enum(["Active", "Captured"]);

export const AnomalySchema = z.object({
  id: z.string(),
  name: z.string(),
  threatLevel: ThreatLevelSchema,
  location: z.string(),
  status: AnomalyStatusSchema,
});

export type ThreatLevel = z.infer<typeof ThreatLevelSchema>;
export type AnomalyStatus = z.infer<typeof AnomalyStatusSchema>;
export type Anomaly = z.infer<typeof AnomalySchema>;

