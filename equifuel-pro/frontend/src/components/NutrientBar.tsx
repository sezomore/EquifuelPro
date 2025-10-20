import React from "react";
import Badge from "./ui/Badge";

interface NutrientBarProps {
  name: string;
  current: number;
  required: number;
  unit: string;
  status: "adequate" | "deficit" | "excess";
  percentage: number;
}

const NutrientBar: React.FC<NutrientBarProps> = ({
  name,
  current,
  required,
  unit,
  status,
  percentage,
}) => {
  const getStatusColor = () => {
    if (percentage < 90) return "bg-red-500";
    if (percentage >= 90 && percentage <= 110) return "bg-green-500";
    if (percentage > 110 && percentage <= 130) return "bg-yellow-500";
    return "bg-yellow-600";
  };

  const getStatusBadge = () => {
    if (percentage < 90) return <Badge variant="destructive">Deficit</Badge>;
    if (percentage >= 90 && percentage <= 110) return <Badge variant="success">Adequate</Badge>;
    if (percentage > 110 && percentage <= 130) return <Badge variant="warning">High</Badge>;
    return <Badge variant="warning">Excess</Badge>;
  };

  const displayPercentage = Math.min(percentage, 150);
  const barWidth = (displayPercentage / 150) * 100;

  return (
    <div className="group bg-white p-4 rounded-lg border border-slate-200 hover:border-brand-teal hover:shadow-md transition-all duration-200">
      <div className="flex justify-between items-center mb-2">
        <h3 className="text-sm font-medium text-slate-900">{name}</h3>
        {getStatusBadge()}
      </div>

      <div className="mb-3">
        <div className="flex justify-between text-xs text-slate-600 mb-1">
          <span>
            Current: <span className="font-semibold text-slate-900">{current.toFixed(1)} {unit}</span>
          </span>
          <span>
            Required: <span className="font-semibold text-slate-900">{required.toFixed(1)} {unit}</span>
          </span>
        </div>

        {/* Bar with 0-150% scale */}
        <div className="relative w-full bg-slate-100 rounded-full h-4 overflow-hidden">
          {/* Target range indicator (90-110%) */}
          <div 
            className="absolute h-full bg-green-100" 
            style={{ 
              left: `${(90/150) * 100}%`, 
              width: `${(20/150) * 100}%` 
            }}
          />
          
          {/* Actual bar */}
          <div
            className={`h-full transition-all duration-500 ${getStatusColor()} relative`}
            style={{ width: `${barWidth}%` }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-white/20" />
          </div>
        </div>

        <div className="flex justify-between items-center mt-2">
          <span className="text-xs text-slate-500">0%</span>
          <div className="flex items-center space-x-1">
            <span className="text-xs font-medium text-slate-700">
              {percentage.toFixed(0)}%
            </span>
            <span className="text-xs text-slate-500">of requirement</span>
          </div>
          <span className="text-xs text-slate-500">150%</span>
        </div>
      </div>
    </div>
  );
};

export default NutrientBar;
