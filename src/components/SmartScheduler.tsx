import React, { useState } from 'react';
import { Clock, Zap, DollarSign, Move } from 'lucide-react';
import { TimeSlot, CampusLoad } from '../types';

interface SmartSchedulerProps {
  timeSlots: TimeSlot[];
  campusLoads: CampusLoad[];
  onLoadAssignment?: (slotHour: number, loadId: string) => void;
}

export const SmartScheduler: React.FC<SmartSchedulerProps> = ({
  timeSlots,
  campusLoads,
  onLoadAssignment
}) => {
  const [selectedLoad, setSelectedLoad] = useState<string | null>(null);
  const [scheduledSlots, setScheduledSlots] = useState<{ [key: number]: string[] }>({});

  const getSlotColor = (availability: string) => {
    switch (availability) {
      case 'high':
        return 'bg-green-100 border-green-300 text-green-800';
      case 'moderate':
        return 'bg-yellow-100 border-yellow-300 text-yellow-800';
      default:
        return 'bg-red-100 border-red-300 text-red-800';
    }
  };

  const getAvailabilityLabel = (availability: string) => {
    switch (availability) {
      case 'high':
        return 'High Renewable';
      case 'moderate':
        return 'Moderate Renewable';
      default:
        return 'Low Renewable';
    }
  };

  const handleSlotClick = (hour: number) => {
    if (selectedLoad) {
      setScheduledSlots(prev => {
        const updated = { ...prev };
        if (!updated[hour]) updated[hour] = [];
        if (!updated[hour].includes(selectedLoad)) {
          updated[hour] = [...updated[hour], selectedLoad];
        }
        return updated;
      });
      onLoadAssignment?.(hour, selectedLoad);
    }
  };

  const calculateSavings = (load: CampusLoad, slot: TimeSlot) => {
    const baseCost = load.power * 0.12; // Base rate per kWh
    let savings = 0;
    
    if (slot.renewableAvailability === 'high') {
      savings = baseCost * 0.7; // 70% savings during high renewable periods
    } else if (slot.renewableAvailability === 'moderate') {
      savings = baseCost * 0.4; // 40% savings during moderate periods
    }
    
    return Math.round(savings);
  };

  const formatHour = (hour: number) => {
    return `${hour.toString().padStart(2, '0')}:00`;
  };

  return (
    <div className="space-y-6">
      {/* Load Selection */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Campus Loads</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {campusLoads.map((load) => (
            <button
              key={load.id}
              onClick={() => setSelectedLoad(selectedLoad === load.id ? null : load.id)}
              className={`p-4 rounded-lg border-2 transition-all ${
                selectedLoad === load.id
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 bg-white hover:border-gray-300'
              }`}
            >
              <div className="flex items-center gap-2 mb-2">
                <Zap className="w-5 h-5 text-gray-600" />
                <span className="font-medium text-gray-900">{load.name}</span>
              </div>
              <div className="text-sm text-gray-600">
                <div>{load.power} kW × {load.duration}h</div>
                <div className="flex items-center gap-1 mt-1">
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    load.priority === 'high' ? 'bg-red-100 text-red-800' :
                    load.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {load.priority} priority
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Timeline */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">24-Hour Smart Scheduler</h2>
          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-200 rounded"></div>
              <span>High Renewable</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-yellow-200 rounded"></div>
              <span>Moderate</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-red-200 rounded"></div>
              <span>Low Renewable</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-3">
          {timeSlots.map((slot) => {
            const assignedLoads = scheduledSlots[slot.hour] || [];
            const selectedLoadObj = selectedLoad ? campusLoads.find(l => l.id === selectedLoad) : null;
            const potentialSavings = selectedLoadObj ? calculateSavings(selectedLoadObj, slot) : 0;

            return (
              <button
                key={slot.hour}
                onClick={() => handleSlotClick(slot.hour)}
                className={`p-4 rounded-lg border-2 transition-all hover:shadow-md ${getSlotColor(slot.renewableAvailability)} ${
                  selectedLoad ? 'cursor-pointer hover:opacity-80' : 'cursor-default'
                }`}
                disabled={!selectedLoad}
              >
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 mb-2">
                    <Clock className="w-4 h-4" />
                    <span className="font-bold">{formatHour(slot.hour)}</span>
                  </div>
                  <div className="text-xs mb-2">
                    {getAvailabilityLabel(slot.renewableAvailability)}
                  </div>
                  <div className="text-xs space-y-1">
                    <div>☀️ {Math.round(slot.solarForecast)}kW</div>
                    <div>💨 {Math.round(slot.windForecast)}kW</div>
                  </div>
                  {assignedLoads.length > 0 && (
                    <div className="mt-2 pt-2 border-t border-gray-300">
                      <div className="text-xs font-medium">Assigned:</div>
                      {assignedLoads.map(loadId => {
                        const load = campusLoads.find(l => l.id === loadId);
                        return (
                          <div key={loadId} className="text-xs truncate">
                            {load?.name}
                          </div>
                        );
                      })}
                    </div>
                  )}
                  {selectedLoad && potentialSavings > 0 && (
                    <div className="mt-2 pt-2 border-t border-gray-300">
                      <div className="flex items-center justify-center gap-1 text-xs font-medium">
                        <DollarSign className="w-3 h-3" />
                        ₹{potentialSavings} saved
                      </div>
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {selectedLoad && (
          <div className="mt-4 p-4 bg-blue-50 rounded-lg">
            <div className="flex items-center gap-2 text-blue-800">
              <Move className="w-4 h-4" />
              <span className="text-sm font-medium">
                Click on time slots to assign "{campusLoads.find(l => l.id === selectedLoad)?.name}" 
                to optimal renewable energy periods
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};