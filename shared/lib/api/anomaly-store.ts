import { Anomaly, ThreatLevel } from "@/shared/lib/zod/anomaly.schema";

const mockAnomalies: Anomaly[] = [
  {
    id: "1",
    name: "Kitsune",
    threatLevel: "High",
    location: "Shibuya",
    status: "Active",
  },
  {
    id: "2",
    name: "Yurei",
    threatLevel: "Critical",
    location: "Shinjuku",
    status: "Active",
  },
  {
    id: "3",
    name: "Oni",
    threatLevel: "Medium",
    location: "Harajuku",
    status: "Active",
  },
  {
    id: "4",
    name: "Tengu",
    threatLevel: "Low",
    location: "Roppongi",
    status: "Active",
  },
  {
    id: "5",
    name: "Kappa",
    threatLevel: "Medium",
    location: "Ginza",
    status: "Active",
  },
  {
    id: "6",
    name: "Nue",
    threatLevel: "High",
    location: "Akihabara",
    status: "Active",
  },
  {
    id: "7",
    name: "Bake-danuki",
    threatLevel: "Low",
    location: "Asakusa",
    status: "Active",
  },
  {
    id: "8",
    name: "Jorogumo",
    threatLevel: "Critical",
    location: "Ikebukuro",
    status: "Active",
  },
];

let anomaliesState = [...mockAnomalies];

export function getAnomaliesState(): Anomaly[] {
  return anomaliesState;
}

export function updateAnomalyThreatLevel(
  id: string,
  threatLevel: ThreatLevel
): void {
  const anomaly = anomaliesState.find((a) => a.id === id);
  if (anomaly) {
    anomaly.threatLevel = threatLevel;
  }
}

export function captureAnomaly(id: string): Anomaly | null {
  const anomaly = anomaliesState.find((a) => a.id === id);
  if (anomaly && anomaly.status === "Active") {
    anomaly.status = "Captured";
    return { ...anomaly };
  }
  return null;
}

