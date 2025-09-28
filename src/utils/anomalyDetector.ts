import { buildingLoadData, expectedLoadThresholds } from "../data/alertMockData";

export type AnomalyAlert = {
  building: string;
  time: string;
  detectedLoad: number;
  expectedRange: string;
  suggestedAction: string;
};

export function detectAnomalies() {
  const alerts: AnomalyAlert[] = [];
  buildingLoadData.forEach(({ building, time, load }) => {
    const threshold = expectedLoadThresholds[building];
    if (threshold && load > threshold.max) {
      alerts.push({
        building,
        time,
        detectedLoad: load,
        expectedRange: `< ${threshold.max} kW`,
        suggestedAction: "Please check AC/Machinery left ON."
      });
    }
  });
  return alerts;
}
