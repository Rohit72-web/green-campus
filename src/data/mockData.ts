import { EnergyData, WeatherData, BatteryStatus, TimeSlot, CampusLoad, Recommendation } from '../types';

// Generate mock energy data for the next 24 hours
export const generateForecastData = (): EnergyData[] => {
  const data: EnergyData[] = [];
  const now = new Date();
  
  for (let i = 0; i < 24; i++) {
    const timestamp = new Date(now.getTime() + i * 60 * 60 * 1000);
    const hour = timestamp.getHours();
    
    // Solar generation pattern (peak at noon)
    const solarBase = Math.max(0, Math.sin((hour - 6) * Math.PI / 12)) * 150;
    const solar = Math.max(0, solarBase + (Math.random() - 0.5) * 30);
    
    // Wind generation (more variable)
    const wind = Math.random() * 80 + 20;
    
    // Demand pattern (higher during day, peak at evening)
    const demandBase = hour < 6 || hour > 22 ? 80 : hour < 18 ? 120 : 180;
    const demand = demandBase + (Math.random() - 0.5) * 40;
    
    // Battery level simulation
    const battery = 60 + Math.sin(i * 0.3) * 30;
    
    // Grid import/export
    const totalGeneration = solar + wind;
    const grid = demand - totalGeneration;
    
    data.push({
      timestamp: timestamp.toISOString(),
      solar: Math.round(solar * 10) / 10,
      wind: Math.round(wind * 10) / 10,
      demand: Math.round(demand * 10) / 10,
      battery: Math.max(0, Math.min(100, Math.round(battery * 10) / 10)),
      grid: Math.round(grid * 10) / 10
    });
  }
  
  return data;
};

export const currentWeather: WeatherData = {
  temperature: 24,
  condition: 'sunny',
  windSpeed: 12,
  cloudCover: 20
};

export const batteryStatus: BatteryStatus = {
  percentage: 76,
  state: 'charging',
  capacity: 500,
  power: 45
};

export const timeSlots: TimeSlot[] = Array.from({ length: 24 }, (_, i) => {
  const hour = new Date().getHours() + i;
  const normalizedHour = hour % 24;
  
  // Determine renewable availability based on time
  let availability: 'high' | 'moderate' | 'low';
  if ((normalizedHour >= 9 && normalizedHour <= 15) || (normalizedHour >= 18 && normalizedHour <= 20)) {
    availability = 'high';
  } else if ((normalizedHour >= 6 && normalizedHour <= 8) || (normalizedHour >= 16 && normalizedHour <= 17)) {
    availability = 'moderate';
  } else {
    availability = 'low';
  }
  
  return {
    hour: normalizedHour,
    renewableAvailability: availability,
    solarForecast: Math.max(0, Math.sin((normalizedHour - 6) * Math.PI / 12)) * 150,
    windForecast: Math.random() * 80 + 20,
    demandForecast: normalizedHour < 6 || normalizedHour > 22 ? 80 : normalizedHour < 18 ? 120 : 180,
    assignedLoads: []
  };
});

export const campusLoads: CampusLoad[] = [
  {
    id: 'labs',
    name: 'Research Labs',
    power: 85,
    duration: 4,
    priority: 'high',
    flexible: true
  },
  {
    id: 'workshops',
    name: 'Workshops',
    power: 65,
    duration: 3,
    priority: 'medium',
    flexible: true
  },
  {
    id: 'hvac',
    name: 'HVAC System',
    power: 120,
    duration: 8,
    priority: 'high',
    flexible: false
  },
  {
    id: 'lighting',
    name: 'Garden Lights',
    power: 25,
    duration: 10,
    priority: 'low',
    flexible: true
  }
];

export const recommendations: Recommendation[] = [
  {
    id: '1',
    message: 'Battery is 76% full and charging. Good time to run high-power equipment.',
    priority: 'high',
    action: 'Schedule Labs'
  },
  {
    id: '2',
    message: 'Solar peak expected at 12:00 PM. Consider shifting workshop activities.',
    priority: 'medium',
    action: 'Shift Load'
  },
  {
    id: '3',
    message: 'Wind generation above average. Optimal for charging electric vehicles.',
    priority: 'medium'
  },
  {
    id: '4',
    message: 'Grid demand low until 6 PM. Perfect window for maintenance activities.',
    priority: 'low'
  }
];