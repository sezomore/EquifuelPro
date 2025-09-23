import React, { useState, useEffect } from "react";
import { useStore } from "../store/useStore";
import Input from "./ui/Input";
import Button from "./ui/Button";

interface OverridesModalProps {
  onClose: () => void;
  currentPresets: {
    sweat_mult: number;
    vit_e_iu: number;
  } | null;
}

const OverridesModal: React.FC<OverridesModalProps> = ({ 
  onClose, 
  currentPresets 
}) => {
  const { overrides, setOverrides } = useStore();
  const [localOverrides, setLocalOverrides] = useState({
    sweat_mult: overrides.sweat_mult?.toString() || "",
    vit_e_iu: overrides.vit_e_iu?.toString() || "",
  });

  const handleSave = () => {
    const newOverrides: any = {};
    
    if (localOverrides.sweat_mult !== "") {
      const value = parseFloat(localOverrides.sweat_mult);
      if (!isNaN(value) && value > 0) {
        newOverrides.sweat_mult = value;
      }
    }
    
    if (localOverrides.vit_e_iu !== "") {
      const value = parseInt(localOverrides.vit_e_iu);
      if (!isNaN(value) && value > 0) {
        newOverrides.vit_e_iu = value;
      }
    }
    
    setOverrides(newOverrides);
    onClose();
  };

  const handleReset = () => {
    setLocalOverrides({
      sweat_mult: "",
      vit_e_iu: "",
    });
    setOverrides({});
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Advanced Overrides</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
          >
            ×
          </button>
        </div>
        
        <div className="space-y-4">
          <div>
            <p className="text-sm text-gray-600 mb-4">
              Override the default preset values with custom requirements. 
              Leave fields empty to use preset values.
            </p>
            
            {currentPresets && (
              <div className="bg-blue-50 p-3 rounded mb-4">
                <div className="text-sm font-medium text-blue-900 mb-1">
                  Current Preset Values:
                </div>
                <div className="text-sm text-blue-700">
                  Sweat Multiplier: {currentPresets.sweat_mult.toFixed(2)}
                </div>
                <div className="text-sm text-blue-700">
                  Vitamin E: {currentPresets.vit_e_iu} IU/day
                </div>
              </div>
            )}
          </div>
          
          <Input
            label="Sweat Multiplier (Custom)"
            type="number"
            step="0.1"
            min="0.5"
            max="3.0"
            value={localOverrides.sweat_mult}
            onChange={(e) =>
              setLocalOverrides({
                ...localOverrides,
                sweat_mult: e.target.value,
              })
            }
            placeholder={currentPresets ? currentPresets.sweat_mult.toFixed(2) : "1.0"}
            helperText="Multiplier for electrolyte requirements (0.5-3.0)"
          />
          
          <Input
            label="Vitamin E Target (Custom)"
            type="number"
            min="200"
            max="3000"
            value={localOverrides.vit_e_iu}
            onChange={(e) =>
              setLocalOverrides({
                ...localOverrides,
                vit_e_iu: e.target.value,
              })
            }
            placeholder={currentPresets ? currentPresets.vit_e_iu.toString() : "800"}
            helperText="Daily vitamin E requirement in IU (200-3000)"
          />
        </div>
        
        <div className="flex justify-between mt-6">
          <Button variant="outline" onClick={handleReset}>
            Reset to Presets
          </Button>
          <div className="space-x-2">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button onClick={handleSave}>
              Save Overrides
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OverridesModal;