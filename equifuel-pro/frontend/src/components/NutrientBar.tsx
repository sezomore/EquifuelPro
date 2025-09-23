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
    // Traffic light colors: Red (severe deficit/excess) -> Orange (moderate) -> Yellow (minor) -> Green (adequate)
    if (percentage >= 90 && percentage <= 120) return "bg-green-500"; // Adequate - Green
    if (percentage >= 80 && percentage < 90) return "bg-yellow-500"; // Minor deficit - Yellow
    if (percentage >= 70 && percentage < 80) return "bg-yellow-600"; // Yellow-orange
    if (percentage >= 50 && percentage < 70) return "bg-orange-500"; // Moderate deficit - Orange
    if (percentage < 50) return "bg-red-500"; // Severe deficit - Red
    if (percentage > 120 && percentage <= 150) return "bg-yellow-500"; // Minor excess - Yellow
    if (percentage > 150) return "bg-red-500"; // Severe excess - Red
    return "bg-red-500";
  };

  const getStatusBadge = () => {
    if (status === "adequate") return <Badge variant="success">Adequate</Badge>;
    if (status === "deficit") return <Badge variant="warning">Deficit</Badge>;
    return <Badge variant="destructive">Excess</Badge>;
  };

  const displayPercentage = Math.min(percentage, 150); // Cap display at 150%

  return (
    <div className="bg-white p-4 rounded-lg border border-gray-200">
      <div className="flex justify-between items-center mb-2">
        <h3 className="text-sm font-medium text-gray-900">{name}</h3>
        {getStatusBadge()}
      </div>

      <div className="mb-3">
        <div className="flex justify-between text-xs text-gray-600 mb-1">
          <span>
            Current: {current.toFixed(1)} {unit}
          </span>
          <span>
            Required: {required.toFixed(1)} {unit}
          </span>
        </div>

        <div className="w-full bg-gray-200 rounded-full h-3">
          <div
            className={`h-3 rounded-full transition-all duration-300 ${getStatusColor()}`}
            style={{ width: `${Math.min(displayPercentage, 100)}%` }}
          />
        </div>

        <div className="flex justify-between items-center mt-1">
          <span className="text-xs text-gray-500">0%</span>
          <span className="text-xs font-medium text-gray-700">
            {percentage.toFixed(0)}% of requirement
          </span>
          <span className="text-xs text-gray-500">150%+</span>
        </div>
      </div>
    </div>
  );
};

export default NutrientBar;
