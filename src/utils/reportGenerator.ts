import { EnergyData, BatteryStatus } from '../types';
import { format } from 'date-fns';

export interface ReportData {
  timestamp: string;
  totalSolarGenerated: number;
  totalWindGenerated: number;
  totalEnergyConsumed: number;
  totalGridImport: number;
  totalGridExport: number;
  averageBatteryLevel: number;
  carbonSavings: number;
  costSavings: number;
  peakSolarHour: string;
  peakWindHour: string;
  peakDemandHour: string;
  renewablePercentage: number;
}

export const generateReportData = (forecastData: EnergyData[], batteryStatus: BatteryStatus): ReportData => {
  const totalSolarGenerated = forecastData.reduce((sum, data) => sum + data.solar, 0);
  const totalWindGenerated = forecastData.reduce((sum, data) => sum + data.wind, 0);
  const totalEnergyConsumed = forecastData.reduce((sum, data) => sum + data.demand, 0);
  const totalGridImport = forecastData.reduce((sum, data) => sum + Math.max(0, data.grid), 0);
  const totalGridExport = forecastData.reduce((sum, data) => sum + Math.max(0, -data.grid), 0);
  const averageBatteryLevel = forecastData.reduce((sum, data) => sum + data.battery, 0) / forecastData.length;

  // Find peak hours
  const peakSolar = forecastData.reduce((max, data) => data.solar > max.solar ? data : max);
  const peakWind = forecastData.reduce((max, data) => data.wind > max.wind ? data : max);
  const peakDemand = forecastData.reduce((max, data) => data.demand > max.demand ? data : max);

  const totalRenewableGenerated = totalSolarGenerated + totalWindGenerated;
  const renewablePercentage = (totalRenewableGenerated / totalEnergyConsumed) * 100;

  // Calculate carbon savings (assuming 0.82 kg CO2 per kWh from grid)
  const carbonSavings = totalRenewableGenerated * 0.82;

  // Calculate cost savings (assuming ₹8 per kWh grid rate vs ₹2 per kWh renewable)
  const costSavings = totalRenewableGenerated * 6;

  return {
    timestamp: new Date().toISOString(),
    totalSolarGenerated: Math.round(totalSolarGenerated * 10) / 10,
    totalWindGenerated: Math.round(totalWindGenerated * 10) / 10,
    totalEnergyConsumed: Math.round(totalEnergyConsumed * 10) / 10,
    totalGridImport: Math.round(totalGridImport * 10) / 10,
    totalGridExport: Math.round(totalGridExport * 10) / 10,
    averageBatteryLevel: Math.round(averageBatteryLevel * 10) / 10,
    carbonSavings: Math.round(carbonSavings * 10) / 10,
    costSavings: Math.round(costSavings),
    peakSolarHour: format(new Date(peakSolar.timestamp), 'HH:mm'),
    peakWindHour: format(new Date(peakWind.timestamp), 'HH:mm'),
    peakDemandHour: format(new Date(peakDemand.timestamp), 'HH:mm'),
    renewablePercentage: Math.round(renewablePercentage * 10) / 10
  };
};

export const generateCSVReport = (forecastData: EnergyData[], batteryStatus: BatteryStatus): string => {
  const reportData = generateReportData(forecastData, batteryStatus);
  
  // Summary section
  const summaryCSV = [
    'Campus Virtual Power Plant - Energy Report',
    `Generated on: ${format(new Date(), 'MMM dd, yyyy HH:mm')}`,
    '',
    'SUMMARY METRICS',
    'Metric,Value,Unit',
    `Total Solar Generated,${reportData.totalSolarGenerated},kWh`,
    `Total Wind Generated,${reportData.totalWindGenerated},kWh`,
    `Total Energy Consumed,${reportData.totalEnergyConsumed},kWh`,
    `Grid Import,${reportData.totalGridImport},kWh`,
    `Grid Export,${reportData.totalGridExport},kWh`,
    `Average Battery Level,${reportData.averageBatteryLevel},%`,
    `Renewable Percentage,${reportData.renewablePercentage},%`,
    `Carbon Savings,${reportData.carbonSavings},kg CO2`,
    `Cost Savings,₹${reportData.costSavings},-`,
    '',
    'PEAK HOURS',
    'Type,Time',
    `Peak Solar Generation,${reportData.peakSolarHour}`,
    `Peak Wind Generation,${reportData.peakWindHour}`,
    `Peak Demand,${reportData.peakDemandHour}`,
    '',
    'HOURLY FORECAST DATA',
    'Timestamp,Solar (kW),Wind (kW),Demand (kW),Battery (%),Grid (kW)'
  ];

  // Hourly data
  const hourlyData = forecastData.map(data => 
    `${format(new Date(data.timestamp), 'MMM dd HH:mm')},${data.solar},${data.wind},${data.demand},${data.battery},${data.grid}`
  );

  return [...summaryCSV, ...hourlyData].join('\n');
};

export const downloadCSVReport = (forecastData: EnergyData[], batteryStatus: BatteryStatus): void => {
  const csvContent = generateCSVReport(forecastData, batteryStatus);
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  
  if (link.download !== undefined) {
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `campus-vpp-report-${format(new Date(), 'yyyy-MM-dd-HHmm')}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
};