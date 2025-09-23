import React, { useState, useEffect } from "react";
import { useStore } from "../store/useStore";
import Card, { CardHeader, CardTitle, CardContent } from "./ui/Card";
import Badge from "./ui/Badge";
import Tooltip from "./ui/Tooltip";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

interface NutrientTotal {
  name: string;
  value: number | null;
  unit: string;
  status?: "good" | "low" | "high" | "unknown";
}

const LiveTotals: React.FC = () => {
  const { horseProfile, dietInput } = useStore();
  const [totals, setTotals] = useState<NutrientTotal[]>([
    { name: "DE Energy", value: null, unit: "Mcal", status: "unknown" },
    { name: "Crude Protein", value: null, unit: "g", status: "unknown" },
    { name: "Lysine", value: null, unit: "g", status: "unknown" },
    { name: "Sodium", value: null, unit: "g", status: "unknown" },
    { name: "Chloride", value: null, unit: "g", status: "unknown" },
    { name: "Potassium", value: null, unit: "g", status: "unknown" },
    { name: "Calcium", value: null, unit: "g", status: "unknown" },
    { name: "Phosphorus", value: null, unit: "g", status: "unknown" },
    { name: "Vitamin E", value: null, unit: "IU", status: "unknown" },
  ]);
  const [caPRatio, setCaPRatio] = useState<number | null>(null);
  const [starchLoad, setStarchLoad] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);

  // Calculate totals whenever diet input changes
  useEffect(() => {
    const calculateTotals = async () => {
      // Only calculate if we have a valid horse profile and at least one diet item
      if (!horseProfile.name || horseProfile.weight_kg <= 0) {
        return;
      }

      const hasDiet =
        dietInput.forages.length > 0 ||
        dietInput.feeds.length > 0 ||
        dietInput.supplements.length > 0;

      if (!hasDiet) {
        // Reset to unknown state
        setTotals((prev) =>
          prev.map((t) => ({ ...t, value: null, status: "unknown" })),
        );
        setCaPRatio(null);
        setStarchLoad(null);
        return;
      }

      setLoading(true);
      try {
        const response = await fetch(`${API_URL}/api/analyze`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            horse_profile: horseProfile,
            diet_input: dietInput,
          }),
        });

        if (response.ok) {
          const data = await response.json();

          // Update nutrient totals from intake data
          const intake = data.intake || {};
          const newTotals: NutrientTotal[] = [
            {
              name: "DE Energy",
              value: intake.de_mcal || 0,
              unit: "Mcal",
              status: "good" as const,
            },
            {
              name: "Crude Protein",
              value: intake.crude_protein_g || 0,
              unit: "g",
              status: "good" as const,
            },
            {
              name: "Lysine",
              value: intake.lysine_g || 0,
              unit: "g",
              status: "good" as const,
            },
            {
              name: "Sodium",
              value: intake.sodium_g || 0,
              unit: "g",
              status: "good" as const,
            },
            {
              name: "Chloride",
              value: intake.chloride_g || 0,
              unit: "g",
              status: "good" as const,
            },
            {
              name: "Potassium",
              value: intake.potassium_g || 0,
              unit: "g",
              status: "good" as const,
            },
            {
              name: "Calcium",
              value: intake.calcium_g || 0,
              unit: "g",
              status: "good" as const,
            },
            {
              name: "Phosphorus",
              value: intake.phosphorus_g || 0,
              unit: "g",
              status: "good" as const,
            },
            {
              name: "Vitamin E",
              value: intake.vitamin_e_iu || 0,
              unit: "IU",
              status: "good" as const,
            },
          ];

          setTotals(newTotals);

          // Calculate Ca:P ratio
          const calcium = intake.calcium_g || 0;
          const phosphorus = intake.phosphorus_g || 0;
          if (phosphorus > 0) {
            setCaPRatio(calcium / phosphorus);
          } else {
            setCaPRatio(null);
          }

          // Calculate starch load (as percentage of body weight)
          const starchKg = intake.starch_g ? intake.starch_g / 1000 : 0;
          if (horseProfile.weight_kg > 0 && starchKg > 0) {
            setStarchLoad((starchKg / horseProfile.weight_kg) * 100);
          } else {
            setStarchLoad(0);
          }
        } else {
          console.error("Error calculating totals:", response.status);
        }
      } catch (error) {
        console.error("Error calculating totals:", error);
      } finally {
        setLoading(false);
      }
    };

    const timeoutId = setTimeout(calculateTotals, 500); // Debounce API calls
    return () => clearTimeout(timeoutId);
  }, [horseProfile, dietInput]);

  const formatValue = (value: number | null, decimals = 1): string => {
    if (value === null) return "unknown";
    return value.toFixed(decimals);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "good":
        return <Badge variant="success">✓</Badge>;
      case "low":
        return <Badge variant="warning">Low</Badge>;
      case "high":
        return <Badge variant="destructive">High</Badge>;
      default:
        return <Badge variant="secondary">?</Badge>;
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          Live Nutrition Totals
          {loading && (
            <div className="animate-spin rounded-full h-4 w-4 border-2 border-blue-600 border-t-transparent"></div>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {/* Main nutrients */}
          {totals.map((total) => (
            <div
              key={total.name}
              className="flex justify-between items-center py-2 border-b border-gray-100"
            >
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-gray-700">
                  {total.name}
                </span>
                {getStatusBadge(total.status || "unknown")}
              </div>
              <span className="text-sm text-gray-900">
                {formatValue(total.value)} {total.unit}
              </span>
            </div>
          ))}

          {/* Special calculated values */}
          <div className="pt-4 border-t border-gray-200">
            <div className="flex justify-between items-center py-2">
              <div className="flex items-center gap-2">
                <Tooltip content="Calcium to Phosphorus ratio should be between 1.2:1 and 2.5:1. Imbalanced ratios can affect bone development and mineral absorption.">
                  <span className="text-sm font-medium text-gray-700 cursor-help border-b border-dotted border-gray-400">
                    Ca:P Ratio
                  </span>
                </Tooltip>
                <Badge
                  variant={
                    caPRatio && caPRatio >= 1.2 && caPRatio <= 2.5
                      ? "success"
                      : "high"
                  }
                >
                  {caPRatio && caPRatio >= 1.2 && caPRatio <= 2.5 ? "✓" : "!"}
                </Badge>
              </div>
              <span className="text-sm text-gray-900">
                {caPRatio ? `${caPRatio.toFixed(2)}:1` : "unknown"}
              </span>
            </div>

            <div className="flex justify-between items-center py-2">
              <div className="flex items-center gap-2">
                <Tooltip content="Total starch intake should not exceed 0.2% of body weight to reduce risk of digestive disorders, laminitis, and colic. Consider splitting meals if approaching this limit.">
                  <span className="text-sm font-medium text-gray-700 cursor-help border-b border-dotted border-gray-400">
                    Starch Load
                  </span>
                </Tooltip>
                <Badge
                  variant={
                    starchLoad !== null && starchLoad <= 0.2
                      ? "success"
                      : "high"
                  }
                >
                  {starchLoad !== null && starchLoad <= 0.2 ? "✓" : "!"}
                </Badge>
              </div>
              <span className="text-sm text-gray-900">
                {starchLoad !== null
                  ? `${starchLoad.toFixed(2)}% BW`
                  : "unknown"}
              </span>
            </div>
          </div>

          {/* Helper text */}
          <div className="pt-4 border-t border-gray-200">
            <div className="text-xs text-gray-500 space-y-1">
              <p>
                •
                <Tooltip content="Maximum recommended concentrate feeding per meal to maintain digestive health and prevent grain overload.">
                  <span className="cursor-help border-b border-dotted border-gray-400">
                    Grain/meal limit: 0.5% BW
                  </span>
                </Tooltip>
              </p>
              <p>
                •
                <Tooltip content="Working horses need 10-15g sodium daily. Salt provides essential electrolytes for muscle function and sweat replacement.">
                  <span className="cursor-help border-b border-dotted border-gray-400">
                    Salt requirement: 10-15g/day
                  </span>
                </Tooltip>
              </p>
              <p>
                •
                <Tooltip content="Vitamin E requirement varies by work level: Light work 50-80 IU/kg BW, Heavy work 80-100 IU/kg BW. Critical antioxidant for muscle function.">
                  <span className="cursor-help border-b border-dotted border-gray-400">
                    Vitamin E: 50-100 IU/kg BW
                  </span>
                </Tooltip>
              </p>
              <p>• Values update automatically as you build the diet</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default LiveTotals;
