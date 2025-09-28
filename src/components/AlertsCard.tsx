import React from "react";
import { useAlerts } from "../context/AlertsContext";

const AlertsCard: React.FC = () => {
  const { alerts } = useAlerts();
  return (
    <div className="bg-white rounded-lg shadow p-4 mb-4 w-full max-w-xl">
      <h2 className="text-lg font-semibold mb-2 flex items-center">
        <span className="mr-2">⚠️</span> Latest Anomaly Alerts
      </h2>
      {alerts.length === 0 ? (
        <div className="text-gray-500">No anomalies detected.</div>
      ) : (
        <ul className="space-y-2">
          {alerts.slice(0, 5).map((alert, idx) => (
            <li key={idx} className="border-l-4 border-red-500 pl-2 py-1 bg-red-50 rounded">
              <div className="font-medium">{alert.building} | {alert.time}</div>
              <div className="text-sm text-gray-700">
                {alert.detectedLoad} kW detected (expected {alert.expectedRange})
              </div>
              <div className="text-xs text-red-700 font-semibold">{alert.suggestedAction}</div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default AlertsCard;
