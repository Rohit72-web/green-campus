import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';
import { EnergyData } from '../types';
import { format } from 'date-fns';

interface ForecastChartProps {
  data: EnergyData[];
}

export const ForecastChart: React.FC<ForecastChartProps> = ({ data }) => {
  const formatXAxis = (tickItem: string) => {
    return format(new Date(tickItem), 'HH:mm');
  };

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-4 border border-gray-200 rounded-lg shadow-lg">
          <p className="font-medium text-gray-900">
            {format(new Date(label), 'MMM dd, HH:mm')}
          </p>
          {payload.map((entry: any, index: number) => (
            <p key={index} style={{ color: entry.color }} className="text-sm">
              {entry.name}: {entry.value.toFixed(1)} kW
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">24-Hour Energy Forecast</h2>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis 
              dataKey="timestamp" 
              tickFormatter={formatXAxis}
              stroke="#666"
              fontSize={12}
            />
            <YAxis stroke="#666" fontSize={12} />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            <Line
              type="monotone"
              dataKey="solar"
              stroke="#f59e0b"
              strokeWidth={3}
              name="Solar"
              dot={{ fill: '#f59e0b', strokeWidth: 2, r: 4 }}
            />
            <Line
              type="monotone"
              dataKey="wind"
              stroke="#3b82f6"
              strokeWidth={3}
              name="Wind"
              dot={{ fill: '#3b82f6', strokeWidth: 2, r: 4 }}
            />
            <Line
              type="monotone"
              dataKey="demand"
              stroke="#ef4444"
              strokeWidth={3}
              name="Demand"
              dot={{ fill: '#ef4444', strokeWidth: 2, r: 4 }}
            />
            <Line
              type="monotone"
              dataKey="battery"
              stroke="#10b981"
              strokeWidth={3}
              name="Battery %"
              dot={{ fill: '#10b981', strokeWidth: 2, r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};