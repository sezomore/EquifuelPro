import React from "react";
import { useStore } from "../store/useStore";
import Input, { Select } from "./ui/Input";
import Card, { CardHeader, CardTitle, CardContent } from "./ui/Card";

const HorseProfile: React.FC = () => {
  const { horseProfile, setHorseProfile } = useStore();

  const handleChange = (field: string, value: string | number | undefined) => {
    setHorseProfile({ [field]: value });
  };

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

          <Select
            label="Discipline (Optional)"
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
              { value: "endurance", label: "Endurance" },
              { value: "racing", label: "Racing" },
            ]}
          />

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
    </Card>
  );
};

export default HorseProfile;
