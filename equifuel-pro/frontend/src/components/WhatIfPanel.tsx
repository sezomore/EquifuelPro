import React, { useState, useEffect } from "react";
import Card, { CardHeader, CardTitle, CardContent } from "./ui/Card";
import Badge from "./ui/Badge";
import { useStore } from "../store/useStore";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

interface WhatIfResponse {
  intake: {
    de_mcal_per_day: number;
    cp_g_per_day: number;
    lysine_g_per_day: number;
    na_g_per_day: number;
    cl_g_per_day: number;
    vit_e_iu_per_day: number;
  };
  requirements: {
    de_mcal_per_day: number;
    cp_g_per_day: number;
    lysine_g_per_day: number;
    na_g_per_day: number;
    cl_g_per_day: number;
    vit_e_iu_per_day: number;
  };
  gaps_excesses: Array<{
    nutrient: string;
    status: string;
    delta: number;
  }>;
}

interface WhatIfPanelProps {
  currentIntake: {
    de_mcal_per_day: number;
    cp_g_per_day: number;
    lysine_g_per_day: number;
    na_g_per_day: number;
    cl_g_per_day: number;
    vit_e_iu_per_day: number;
  };
  currentGaps: Array<{
    nutrient: string;
    status: string;
    delta: number;
  }>;
}

const WhatIfPanel: React.FC<WhatIfPanelProps> = ({ currentIntake, currentGaps }) => {
  const { horseProfile, dietInput } = useStore();
  const [oilMl, setOilMl] = useState(0);
  const [alfalfaKg, setAlfalfaKg] = useState(0);
  const [whatIfData, setWhatIfData] = useState<WhatIfResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const performWhatIf = async () => {
    if (oilMl === 0 && alfalfaKg === 0) {
      setWhatIfData(null);
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch(`${API_URL}/api/whatif`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          horse_profile: horseProfile,
          diet: dietInput,
          tweaks: {
            oil_ml: oilMl > 0 ? oilMl : undefined,
            alfalfa_kg: alfalfaKg > 0 ? alfalfaKg : undefined,
          },
        }),
      });

      if (response.ok) {
        const data = await response.json();
        setWhatIfData(data);
      } else {
        console.error("What-if analysis failed");
        setWhatIfData(null);
      }
    } catch (error) {
      console.error("What-if analysis error:", error);
      setWhatIfData(null);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const debounceTimer = setTimeout(performWhatIf, 300);
    return () => clearTimeout(debounceTimer);
  }, [oilMl, alfalfaKg]);

  const getDelta = (current: number, whatif: number): string => {
    const delta = whatif - current;
    if (Math.abs(delta) < 0.01) return "—";
    const sign = delta > 0 ? "+" : "";
    return `${sign}${delta.toFixed(1)}`;
  };

  const getWarningsCleared = (): string[] => {
    if (!whatIfData) return [];
    
    // Check if any gaps moved from deficit/excess to ok
    const clearedWarnings: string[] = [];
    whatIfData.gaps_excesses.forEach(whatIfGap => {
      const baselineGap = currentGaps.find(g => g.nutrient === whatIfGap.nutrient);
      
      // If baseline was deficit/excess and what-if is ok, it's an improvement
      if (baselineGap && 
          (baselineGap.status === "deficit" || baselineGap.status === "excess") && 
          whatIfGap.status === "ok") {
        const nutrientMap: Record<string, string> = {
          "DE": "Energy",
          "CP": "Protein", 
          "Lysine": "Lysine",
          "Sodium": "Salt/Electrolytes",
          "Chloride": "Electrolytes"
        };
        const friendlyName = nutrientMap[whatIfGap.nutrient] || whatIfGap.nutrient;
        clearedWarnings.push(`${friendlyName} improved`);
      }
    });
    
    return clearedWarnings;
  };

  return (
    <Card className="border-amber-200 bg-gradient-to-r from-amber-50 to-yellow-50">
      <CardHeader className="pb-3">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-amber-600 text-white rounded-full flex items-center justify-center">
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014.846 21H9.154a3.374 3.374 0 00-3.847-3.207L4.659 17z" />
            </svg>
          </div>
          <CardTitle className="text-amber-900">What-If Scenario</CardTitle>
          <Badge variant="info">Preview Only</Badge>
        </div>
      </CardHeader>
      
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Controls */}
          <div className="space-y-4">
            <h4 className="font-semibold text-amber-900 mb-3">Add Temporarily:</h4>
            
            {/* Oil Slider */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-sm font-medium text-gray-700">
                  Oil (Corn/Soybean)
                </label>
                <span className="text-sm font-mono bg-white px-2 py-1 rounded">
                  {oilMl} ml
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="300"
                step="30"
                value={oilMl}
                onChange={(e) => setOilMl(Number(e.target.value))}
                className="w-full h-2 bg-amber-200 rounded-lg appearance-none cursor-pointer slider"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>0 ml</span>
                <span>300 ml</span>
              </div>
            </div>

            {/* Alfalfa Slider */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-sm font-medium text-gray-700">
                  Alfalfa Hay
                </label>
                <span className="text-sm font-mono bg-white px-2 py-1 rounded">
                  {alfalfaKg.toFixed(2)} kg
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="2.0"
                step="0.25"
                value={alfalfaKg}
                onChange={(e) => setAlfalfaKg(Number(e.target.value))}
                className="w-full h-2 bg-amber-200 rounded-lg appearance-none cursor-pointer slider"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>0 kg</span>
                <span>2.0 kg</span>
              </div>
            </div>
          </div>

          {/* Results */}
          <div>
            <h4 className="font-semibold text-amber-900 mb-3">Preview Impact:</h4>
            
            {isLoading && (
              <div className="flex items-center text-amber-700 text-sm">
                <div className="animate-spin rounded-full h-4 w-4 border-2 border-amber-600 border-t-transparent mr-2"></div>
                Calculating...
              </div>
            )}
            
            {!isLoading && whatIfData && (
              <div className="space-y-3">
                {/* Nutrient Deltas */}
                <div className="bg-white/60 rounded p-3 border border-amber-200">
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div className="flex justify-between">
                      <span>ΔEnergy:</span>
                      <span className="font-mono text-green-700">
                        {getDelta(currentIntake.de_mcal_per_day, whatIfData.intake.de_mcal_per_day)} Mcal
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>ΔProtein:</span>
                      <span className="font-mono text-green-700">
                        {getDelta(currentIntake.cp_g_per_day, whatIfData.intake.cp_g_per_day)} g
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>ΔLysine:</span>
                      <span className="font-mono text-green-700">
                        {getDelta(currentIntake.lysine_g_per_day, whatIfData.intake.lysine_g_per_day)} g
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>ΔVit E:</span>
                      <span className="font-mono text-green-700">
                        {getDelta(currentIntake.vit_e_iu_per_day, whatIfData.intake.vit_e_iu_per_day)} IU
                      </span>
                    </div>
                  </div>
                </div>

                {/* Warnings Cleared */}
                {getWarningsCleared().length > 0 && (
                  <div className="bg-green-50 border border-green-200 rounded p-3">
                    <h5 className="text-sm font-medium text-green-800 mb-1">✓ Improvements:</h5>
                    <ul className="text-xs text-green-700 space-y-1">
                      {getWarningsCleared().map((warning, idx) => (
                        <li key={idx}>• {warning}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
            
            {!isLoading && !whatIfData && (oilMl > 0 || alfalfaKg > 0) === false && (
              <div className="text-sm text-gray-500 italic">
                Move sliders to preview changes
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default WhatIfPanel;