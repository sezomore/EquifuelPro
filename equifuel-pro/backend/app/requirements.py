from typing import Dict, Any

def get_discipline_presets() -> Dict[str, Any]:
    """Return discipline and workload multipliers used by the engine"""
    
    # Base multipliers by workload
    base_de_multipliers = {
        "maintenance": 1.0,
        "light": 1.2,
        "moderate": 1.4,
        "heavy": 1.6,
        "very_heavy": 1.8
    }
    
    base_sweat_multipliers = {
        "maintenance": 1.0,
        "light": 1.1,
        "moderate": 1.2,
        "heavy": 1.4,
        "very_heavy": 1.6
    }
    
    base_vitamin_e_targets = {
        "maintenance": 600,
        "light": 700,
        "moderate": 800,
        "heavy": 1200,
        "very_heavy": 1600
    }
    
    # Discipline-specific adjustments
    discipline_adjustments = {
        "jumping": {
            "sweat_mult_adjustment": 1.1,  # 10% higher sweat due to intense bursts
            "vit_e_adjustment": 1.2,       # 20% higher vit E for muscle recovery
            "description": "Show jumping requires explosive power and quick recovery"
        },
        "dressage": {
            "sweat_mult_adjustment": 0.9,  # 10% lower sweat (more controlled movement)
            "vit_e_adjustment": 1.0,       # Standard vit E requirements
            "description": "Dressage emphasizes precision and sustained collection"
        },
        "eventing": {
            "sweat_mult_adjustment": 1.2,  # 20% higher sweat (cross-country phase)
            "vit_e_adjustment": 1.3,       # 30% higher vit E (multi-phase demands)
            "description": "Eventing combines all disciplines with endurance demands"
        },
        "endurance": {
            "sweat_mult_adjustment": 1.4,  # 40% higher sweat (long duration)
            "vit_e_adjustment": 1.1,       # 10% higher vit E for sustained effort
            "description": "Endurance requires sustained effort over long distances"
        },
        "racing": {
            "sweat_mult_adjustment": 1.3,  # 30% higher sweat (high intensity)
            "vit_e_adjustment": 1.4,       # 40% higher vit E (intense anaerobic work)
            "description": "Racing demands maximum speed and power output"
        },
        "general": {
            "sweat_mult_adjustment": 1.0,  # No adjustment
            "vit_e_adjustment": 1.0,       # No adjustment
            "description": "General riding with standard requirements"
        }
    }
    
    # Climate multiplier for hot conditions
    hot_climate_multiplier = 1.15
    
    return {
        "base_de_multipliers": base_de_multipliers,
        "base_sweat_multipliers": base_sweat_multipliers,
        "base_vitamin_e_targets": base_vitamin_e_targets,
        "discipline_adjustments": discipline_adjustments,
        "hot_climate_multiplier": hot_climate_multiplier,
        "notes": {
            "de_multipliers": "Applied to base DE requirement (16.7 * MBW^0.75)",
            "sweat_multipliers": "Applied to Na, K, Cl requirements; discipline adjustments applied first, then hot climate multiplier",
            "vitamin_e_targets": "Daily vitamin E requirement in IU; discipline adjustments applied to base workload targets",
            "discipline_adjustments": "Multipliers applied to base workload values based on discipline-specific demands"
        }
    }