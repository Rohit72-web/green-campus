import React from "react";
import { useAlerts } from "../context/AlertsContext";

const AlertsSidebar: React.FC = () => {
  const { alerts } = useAlerts();
  const [sortBy, setSortBy] = React.useState<'date' | 'building'>('date');

  const sortedAlerts = [...alerts].sort((a, b) => {
    if (sortBy === 'building') {
      return a.building.localeCompare(b.building);
    }
    // Default: sort by time (descending, latest first)
    return b.time.localeCompare(a.time);
  });

  return (
    <div className="bg-white rounded-lg shadow p-4 w-full max-w-xs h-full overflow-y-auto">
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-lg font-semibold flex items-center">
          <span className="mr-2">⚠️</span> Alerts
        </h2>
        <select
          className="border rounded px-2 py-1 text-sm"
          value={sortBy}
          onChange={e => setSortBy(e.target.value as 'date' | 'building')}
        >
          <option value="date">Sort by Date</option>
          <option value="building">Sort by Building</option>
        </select>
      </div>
      {sortedAlerts.length === 0 ? (
        <div className="text-gray-500">No anomalies detected.</div>
      ) : (
        <ul className="space-y-2">
          {sortedAlerts.map((alert, idx) => (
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

export default AlertsSidebar;
