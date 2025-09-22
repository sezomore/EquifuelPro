"""
Upper Limit (UL) safety checks for equine nutrition.

Implements professional safety monitoring for vitamins and minerals
that can be toxic at high levels.
"""

from typing import List
from .schemas import Intake, HorseProfile


def ul_warnings(intake: Intake, horse: HorseProfile) -> List[str]:
    """
    Check for Upper Limit violations in the diet.
    
    Returns list of warning messages for nutrients exceeding safe upper limits.
    Based on NRC and veterinary toxicology guidelines for equines.
    
    Args:
        intake: Current nutrient intake values
        horse: Horse profile for weight-based scaling
        
    Returns:
        List of warning strings for UL violations
    """
    warnings = []
    
    # Selenium Upper Limit: ~5 mg/day for adult horses
    # Chronic selenium toxicity occurs above this level
    SELENIUM_UL_MG = 5.0
    
    if hasattr(intake, 'se_mg_per_day') and intake.se_mg_per_day > SELENIUM_UL_MG:
        excess_mg = intake.se_mg_per_day - SELENIUM_UL_MG
        warnings.append(
            f"Selenium intake ({intake.se_mg_per_day:.1f} mg/day) exceeds safe upper limit "
            f"of {SELENIUM_UL_MG} mg/day by {excess_mg:.1f} mg. Risk of chronic selenosis, "
            f"hair loss, and hoof problems."
        )
    
    # Vitamin A Upper Limit: ~100,000 IU/day for 500 kg horse (scale by body weight)
    # Hypervitaminosis A causes bone problems and poor coat
    BASE_VIT_A_UL_IU = 100000  # For 500 kg horse
    BASE_WEIGHT_KG = 500
    
    scaled_vit_a_ul = BASE_VIT_A_UL_IU * (horse.weight_kg / BASE_WEIGHT_KG)
    
    if hasattr(intake, 'vit_a_iu_per_day') and intake.vit_a_iu_per_day > scaled_vit_a_ul:
        excess_iu = intake.vit_a_iu_per_day - scaled_vit_a_ul
        warnings.append(
            f"Vitamin A intake ({intake.vit_a_iu_per_day:,.0f} IU/day) exceeds safe upper limit "
            f"of {scaled_vit_a_ul:,.0f} IU/day for {horse.weight_kg:.0f} kg horse by {excess_iu:,.0f} IU. "
            f"Risk of bone abnormalities and poor hair coat."
        )
    
    return warnings