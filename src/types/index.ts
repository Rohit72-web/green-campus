export interface EnergyData {
  timestamp: string;
  solar: number;
  wind: number;
  demand: number;
  battery: number;
  grid: number;
}

export interface WeatherData {
  temperature: number;
  condition: 'sunny' | 'cloudy' | 'windy' | 'rainy';
  windSpeed: number;
  cloudCover: number;
}

export interface BatteryStatus {
  percentage: number;
  state: 'charging' | 'discharging' | 'idle';
  capacity: number;
  power: number;
}

export interface TimeSlot {
  hour: number;
  renewableAvailability: 'high' | 'moderate' | 'low';
  solarForecast: number;
  windForecast: number;
  demandForecast: number;
  assignedLoads: string[];
}

export interface CampusLoad {
  id: string;
  name: string;
  power: number;
  duration: number;
  priority: 'high' | 'medium' | 'low';
  flexible: boolean;
}

export interface Recommendation {
  id: string;
  message: string;
  priority: 'high' | 'medium' | 'low';
  action?: string;
}