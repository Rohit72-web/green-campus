import React from 'react';
import { Sun, Wind, Battery, Zap, Bell, Download, RefreshCw } from 'lucide-react';
import { StatusCard } from './StatusCard';
import { RecommendationPanel } from './RecommendationPanel';
import { ForecastChart } from './ForecastChart';
import { EnergyData, BatteryStatus, Recommendation } from '../types';
import { createInteractivePDFReport } from '../utils/pdfReportGenerator';

interface DashboardProps {
  forecastData: EnergyData[];
  batteryStatus: BatteryStatus;
  recommendations: Recommendation[];
  currentSolar: number;
  currentWind: number;
  currentGrid: number;
  onSetAlerts?: () => void;
  onShiftLoad?: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  forecastData,
  batteryStatus,
  recommendations,
  currentSolar,
  currentWind,
  currentGrid,
  onSetAlerts,
  onShiftLoad
}) => {
  const currentData = forecastData[0];

  const handleDownloadReport = async () => {
    try {
      await createInteractivePDFReport(forecastData, batteryStatus, recommendations);
    } catch (error) {
      console.error('Error generating report:', error);
      alert('Error generating PDF report. Please try again.');
    }
  };

  return (
    <div className="space-y-6">
      {/* Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatusCard
          title="Solar Power"
          value={currentSolar.toFixed(1)}
          unit="kW"
          status="positive"
          trend="up"
          subtitle="Peak generation expected at noon"
          icon={<Sun className="w-5 h-5" />}
        />
        <StatusCard
          title="Wind Power"
          value={currentWind.toFixed(1)}
          unit="kW"
          status="positive"
          trend="stable"
          subtitle="Consistent generation today"
          icon={<Wind className="w-5 h-5" />}
        />
        <StatusCard
          title="Battery Status"
          value={batteryStatus.percentage.toString()}
          unit="%"
          status={batteryStatus.state === 'charging' ? 'positive' : 'neutral'}
          trend={batteryStatus.state === 'charging' ? 'up' : batteryStatus.state === 'discharging' ? 'down' : 'stable'}
          subtitle={`${batteryStatus.state} at ${batteryStatus.power}kW`}
          icon={<Battery className="w-5 h-5" />}
        />
        <StatusCard
          title="Grid Status"
          value={Math.abs(currentGrid).toFixed(1)}
          unit="kW"
          status={currentGrid < 0 ? 'positive' : 'negative'}
          trend={currentGrid < 0 ? 'down' : 'up'}
          subtitle={currentGrid < 0 ? 'Exporting to grid' : 'Importing from grid'}
          icon={<Zap className="w-5 h-5" />}
        />
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-4">
        <button
          onClick={onSetAlerts}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Bell className="w-4 h-4" />
          Set Alerts
        </button>
        <button
          onClick={handleDownloadReport}
          className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
        >
          <Download className="w-4 h-4" />
          Download Report
        </button>
        <button
          onClick={onShiftLoad}
          className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
        >
          <RefreshCw className="w-4 h-4" />
          Shift Load
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Forecast Chart with Date Selector */}
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-base font-semibold text-gray-800">Energy Forecast</h3>
            <div>
              <label htmlFor="forecast-date" className="mr-2 text-sm text-gray-700">Select Date:</label>
              <input
                type="date"
                id="forecast-date"
                className="border rounded px-2 py-1 text-sm"
                value={new Date().toISOString().slice(0, 10)}
                onChange={() => {}}
                // TODO: Wire up to filter data by date
              />
            </div>
          </div>
          <ForecastChart data={forecastData} />
        </div>

        {/* Recommendations */}
        <div className="lg:col-span-1">
          <RecommendationPanel 
            recommendations={recommendations} 
            onAction={(action) => {
              if (action === 'Schedule Labs' || action === 'Shift Load') {
                onShiftLoad?.();
              }
            }}
          />
        </div>
      </div>
    </div>
  );
};