// Mock data for building loads and expected thresholds

// Ensure at least two anomalies for demo
export const buildingLoadData = [
  { building: "Block A", time: "21:00", load: 25 }, // anomaly (threshold 20)
  { building: "Block B", time: "21:00", load: 15 }, // anomaly (threshold 10)
  { building: "Block C", time: "23:30", load: 2 },  // normal
  { building: "Block D", time: "21:00", load: 3 },  // normal
  { building: "Block E", time: "21:00", load: 2 },  // normal
];

export const expectedLoadThresholds = {
  "Block A": { min: 0, max: 20 },
  "Block B": { min: 0, max: 10 },
  "Block C": { min: 0, max: 3 },
  "Block D": { min: 0, max: 5 },
  "Block E": { min: 0, max: 4 },
};
