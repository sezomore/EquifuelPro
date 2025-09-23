import React, { useState, useEffect } from "react";
import { useStore } from "../store/useStore";
import Input from "./ui/Input";
import Select from "./ui/Select";
import Card, { CardHeader, CardTitle, CardContent } from "./ui/Card";
import Button from "./ui/Button";
import OverridesModal from "./OverridesModal";

const HorseProfile: React.FC = () => {
  const { horseProfile, setHorseProfile, overrides } = useStore();
  const [presets, setPresets] = useState<any>(null);
  const [showOverridesModal, setShowOverridesModal] = useState(false);

  const handleChange = (field: string, value: string | number | undefined) => {
    setHorseProfile({ [field]: value });
  };

  // Fetch discipline presets on component mount
  useEffect(() => {
    const fetchPresets = async () => {
      try {
        const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";
        const response = await fetch(`${API_URL}/api/requirements/presets`);
        const data = await response.json();
        setPresets(data);
      } catch (error) {
        console.error("Failed to fetch presets:", error);
      }
    };
    fetchPresets();
  }, []);

  // Get current preset values based on discipline and workload
  const getCurrentPresets = () => {
    if (!presets || !horseProfile.discipline) return null;
    
    const workloadMapping = {
      "maintenance": "maintenance",
      "light_work": "light",
      "moderate_work": "moderate", 
      "heavy_work": "heavy",
      "very_heavy_work": "very_heavy"
    };
    
    const workloadKey = workloadMapping[horseProfile.activity_level];
    const baseSweatMult = presets.base_sweat_multipliers[workloadKey] || 1.0;
    const baseVitE = presets.base_vitamin_e_targets[workloadKey] || 800;
    
    // Apply discipline-specific adjustments
    const disciplineAdj = presets.discipline_adjustments[horseProfile.discipline];
    const adjustedSweatMult = disciplineAdj 
      ? baseSweatMult * disciplineAdj.sweat_mult_adjustment 
      : baseSweatMult;
    const adjustedVitE = disciplineAdj 
      ? Math.round(baseVitE * disciplineAdj.vit_e_adjustment)
      : baseVitE;
    
    // Apply hot climate multiplier if applicable
    const finalSweatMult = horseProfile.climate === "hot" 
      ? adjustedSweatMult * presets.hot_climate_multiplier 
      : adjustedSweatMult;
    
    return {
      sweat_mult: finalSweatMult,
      vit_e_iu: adjustedVitE,
      discipline_description: disciplineAdj?.description || "Standard requirements"
    };
  };

  const currentPresets = getCurrentPresets();

  return (
    <Card>
      <CardHeader>
        <CardTitle>Horse Profile</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <Input
            label="Horse Name"
            value={horseProfile.name}
            onChange={(e) => handleChange("name", e.target.value)}
            placeholder="Enter horse name"
          />

          <Input
            label="Age (years)"
            type="number"
            step="0.1"
            min="0"
            value={horseProfile.age_years}
            onChange={(e) =>
              handleChange("age_years", parseFloat(e.target.value) || 0)
            }
          />

          <Input
            label="Body Weight (kg)"
            type="number"
            step="1"
            min="0"
            value={horseProfile.weight_kg}
            onChange={(e) =>
              handleChange("weight_kg", parseFloat(e.target.value) || 0)
            }
            helperText="Typical range: 250-800 kg"
          />

          <Select
            label="Activity Level"
            value={horseProfile.activity_level}
            onChange={(e) => handleChange("activity_level", e.target.value)}
            options={[
              { value: "maintenance", label: "Maintenance" },
              { value: "light_work", label: "Light Work" },
              { value: "moderate_work", label: "Moderate Work" },
              { value: "heavy_work", label: "Heavy Work" },
              { value: "very_heavy_work", label: "Very Heavy Work" },
            ]}
          />

          <Select
            label="Life Stage"
            value={horseProfile.life_stage}
            onChange={(e) => handleChange("life_stage", e.target.value)}
            options={[
              { value: "young", label: "Young (< 4 years)" },
              { value: "mature", label: "Mature (4-15 years)" },
              { value: "senior", label: "Senior (> 15 years)" },
            ]}
          />

          <Select
            label="Sex"
            value={horseProfile.sex}
            onChange={(e) => handleChange("sex", e.target.value)}
            options={[
              { value: "mare", label: "Mare" },
              { value: "stallion", label: "Stallion" },
              { value: "gelding", label: "Gelding" },
            ]}
          />

          <div className="space-y-2">
            <Select
              label="Discipline Template"
              value={horseProfile.discipline || ""}
              onChange={(e) =>
                handleChange(
                  "discipline",
                  e.target.value === "" ? undefined : e.target.value,
                )
              }
              options={[
                { value: "", label: "Select discipline..." },
                { value: "jumping", label: "Show Jumping" },
                { value: "dressage", label: "Dressage" },
                { value: "eventing", label: "Eventing" },
                { value: "endurance", label: "Endurance" },
                { value: "racing", label: "Racing" },
                { value: "general", label: "General" },
              ]}
            />
            {currentPresets && (
              <div className="text-sm text-gray-600 bg-gray-50 p-2 rounded">
                <div className="font-medium mb-1">Current Preset Values:</div>
                <div className="text-xs text-gray-500 mb-1 italic">
                  {currentPresets.discipline_description}
                </div>
                <div>Sweat Multiplier: {currentPresets.sweat_mult.toFixed(2)}</div>
                <div>Vitamin E: {currentPresets.vit_e_iu} IU/day</div>
                <Button
                  variant="link"
                  size="sm"
                  onClick={() => setShowOverridesModal(true)}
                  className="p-0 h-auto text-blue-600 underline"
                >
                  Advanced Overrides
                </Button>
              </div>
            )}
          </div>

          <Select
            label="Climate (Optional)"
            value={horseProfile.climate || ""}
            onChange={(e) =>
              handleChange(
                "climate",
                e.target.value === "" ? undefined : e.target.value,
              )
            }
            options={[
              { value: "", label: "Select climate..." },
              { value: "temperate", label: "Temperate" },
              { value: "hot", label: "Hot" },
              { value: "cold", label: "Cold" },
            ]}
          />
        </div>
      </CardContent>
      
      {showOverridesModal && (
        <OverridesModal
          onClose={() => setShowOverridesModal(false)}
          currentPresets={currentPresets}
        />
      )}
    </Card>
  );
};

export default HorseProfile;
