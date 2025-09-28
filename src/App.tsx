import React, { useState, useEffect } from 'react';
import { Calendar, BarChart3, Building2, AlertTriangle } from 'lucide-react';
import { format } from 'date-fns';
import { Dashboard } from './components/Dashboard';
import { SmartScheduler } from './components/SmartScheduler';
import { WeatherWidget } from './components/WeatherWidget';
import AlertsSidebar from './components/AlertsSidebar';
import {
  generateForecastData,
  currentWeather,
  batteryStatus,
  timeSlots,
  campusLoads,
  recommendations
} from './data/mockData';

type Tab = 'dashboard' | 'scheduler' | 'alerts';

function App() {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  const [currentTime, setCurrentTime] = useState(new Date());
  const [forecastData] = useState(() => generateForecastData());

  // Update time every minute
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000);
    return () => clearInterval(interval);
  }, []);

  // Get current energy values (first data point represents "now")
  const currentData = forecastData[0];
  const currentSolar = currentData?.solar || 0;
  const currentWind = currentData?.wind || 0;
  const currentGrid = currentData?.grid || 0;

  const handleSetAlerts = () => {
    alert('Alert system would be configured here. This could include thresholds for battery levels, peak demand times, and renewable generation alerts.');
  };

  const handleShiftLoad = () => {
    setActiveTab('scheduler');
    alert('Navigate to Smart Scheduler to optimize your campus loads for maximum renewable energy usage and cost savings.');
  };

  const handleLoadAssignment = (slotHour: number, loadId: string) => {
    const load = campusLoads.find(l => l.id === loadId);
    if (load) {
      alert(`Assigned ${load.name} to ${slotHour.toString().padStart(2, '0')}:00. This scheduling will optimize renewable energy usage and reduce grid dependency.`);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 flex flex-col">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <Building2 className="w-8 h-8 text-blue-600" />
              <h1 className="text-xl font-bold text-gray-900">Green Campus VPP</h1>
            </div>
            
            <div className="flex items-center gap-6">
              <div className="text-sm text-gray-600">
                {format(currentTime, 'MMM dd, yyyy • HH:mm')}
              </div>
              <WeatherWidget weather={currentWeather} />
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`flex items-center gap-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'dashboard'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <BarChart3 className="w-4 h-4" />
              Energy Dashboard
            </button>
            <button
              onClick={() => setActiveTab('scheduler')}
              className={`flex items-center gap-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'scheduler'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <Calendar className="w-4 h-4" />
              Smart Scheduler
            </button>
            <button
              onClick={() => setActiveTab('alerts')}
              className={`flex items-center gap-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'alerts'
                  ? 'border-red-500 text-red-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <AlertTriangle className="w-4 h-4" />
              Alerts
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        {activeTab === 'dashboard' && (
          <Dashboard
            forecastData={forecastData}
            batteryStatus={batteryStatus}
            recommendations={recommendations}
            currentSolar={currentSolar}
            currentWind={currentWind}
            currentGrid={currentGrid}
            onSetAlerts={handleSetAlerts}
            onShiftLoad={handleShiftLoad}
          />
        )}
        {activeTab === 'scheduler' && (
          <SmartScheduler
            timeSlots={timeSlots}
            campusLoads={campusLoads}
            onLoadAssignment={handleLoadAssignment}
          />
        )}
        {activeTab === 'alerts' && (
          <div className="flex flex-col items-center gap-6">
            <AlertsSidebar />
            {/* Additional static alerts for demo */}
            <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded w-full max-w-xs">
              <div className="font-semibold text-yellow-700 flex items-center mb-1">
                <AlertTriangle className="w-4 h-4 mr-2" /> Solar Maintenance Required
              </div>
              <div className="text-sm text-gray-700">Scheduled maintenance for solar inverters on 30th Sep, 2:00 PM.</div>
            </div>
            <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded w-full max-w-xs">
              <div className="font-semibold text-blue-700 flex items-center mb-1">
                <AlertTriangle className="w-4 h-4 mr-2" /> Dust Cleaning Needed
              </div>
              <div className="text-sm text-gray-700">High dust detected on solar panels. Please schedule cleaning.</div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gray-50 border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center text-sm text-gray-500">
            Campus Virtual Power Plant Dashboard • Optimizing energy for a sustainable future
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;