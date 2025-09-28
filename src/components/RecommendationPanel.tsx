import React from 'react';
import { AlertCircle, CheckCircle, Info, ArrowRight } from 'lucide-react';
import { Recommendation } from '../types';

interface RecommendationPanelProps {
  recommendations: Recommendation[];
  onAction?: (action: string) => void;
}

export const RecommendationPanel: React.FC<RecommendationPanelProps> = ({
  recommendations,
  onAction
}) => {
  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'high':
        return <AlertCircle className="w-5 h-5 text-red-500" />;
      case 'medium':
        return <CheckCircle className="w-5 h-5 text-yellow-500" />;
      default:
        return <Info className="w-5 h-5 text-blue-500" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'border-l-red-500 bg-red-50';
      case 'medium':
        return 'border-l-yellow-500 bg-yellow-50';
      default:
        return 'border-l-blue-500 bg-blue-50';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">Smart Recommendations</h2>
      <div className="space-y-3">
        {recommendations.map((rec) => (
          <div
            key={rec.id}
            className={`border-l-4 p-4 rounded-r-lg ${getPriorityColor(rec.priority)} transition-all hover:shadow-sm`}
          >
            <div className="flex items-start gap-3">
              {getPriorityIcon(rec.priority)}
              <div className="flex-1">
                <p className="text-sm text-gray-700 leading-relaxed">{rec.message}</p>
                {rec.action && (
                  <button
                    onClick={() => onAction?.(rec.action)}
                    className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-blue-600 hover:text-blue-800 transition-colors"
                  >
                    {rec.action}
                    <ArrowRight className="w-3 h-3" />
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};