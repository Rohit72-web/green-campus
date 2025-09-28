import React from 'react';
import { Sun, Cloud, Wind, Thermometer } from 'lucide-react';
import { WeatherData } from '../types';

interface WeatherWidgetProps {
  weather: WeatherData;
}

export const WeatherWidget: React.FC<WeatherWidgetProps> = ({ weather }) => {
  const getWeatherIcon = () => {
    switch (weather.condition) {
      case 'sunny':
        return <Sun className="w-6 h-6 text-yellow-500" />;
      case 'cloudy':
        return <Cloud className="w-6 h-6 text-gray-500" />;
      case 'windy':
        return <Wind className="w-6 h-6 text-blue-500" />;
      default:
        return <Sun className="w-6 h-6 text-yellow-500" />;
    }
  };

  return (
    <div className="flex items-center gap-4 bg-white/10 backdrop-blur-sm rounded-lg px-4 py-2">
      {getWeatherIcon()}
      <div className="flex items-center gap-2">
        <Thermometer className="w-4 h-4 text-gray-600" />
        <span className="text-sm font-medium">{weather.temperature}°C</span>
      </div>
      <div className="flex items-center gap-2">
        <Wind className="w-4 h-4 text-gray-600" />
        <span className="text-sm font-medium">{weather.windSpeed} km/h</span>
      </div>
    </div>
  );
};