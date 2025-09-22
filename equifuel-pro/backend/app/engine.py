"""
EquiFuel Pro Nutrition Calculation Engine

Core algorithms for equine nutrition analysis, requirement estimation,
and feeding recommendations based on professional equine nutrition science.
"""

from typing import Any, Dict, List, Optional

from pydantic import BaseModel

from .constants import (
    LYSINE_CP_RATIO,
    OIL_DENSITY,
    OIL_ENERGY_DENSITY,
    SAFE_GRAIN_MEAL_PERCENT_BW,
    STARCH_LIMIT_G_PER_KG_BW,
)


# Enhanced schemas for engine calculations
class DetailedRequirements(BaseModel):
    """Comprehensive nutritional requirements calculation"""

    horse_id: int
    total_de_mcal: float
    total_crude_protein_g: float
    lysine_g: float
    calcium_g: float
    phosphorus_g: float
    magnesium_g: float
    sodium_g: float
    potassium_g: float
    chloride_g: float
    vitamin_e_iu: float
    # Discipline hints for UI
    discipline_hints: Dict[str, Any] = {}


class DetailedIntake(BaseModel):
    """Comprehensive nutritional intake analysis"""

    total_de_mcal: float
    total_crude_protein_g: float
    total_dry_matter_kg: float
    lysine_g: float
    calcium_g: float
    phosphorus_g: float
    magnesium_g: float
    sodium_g: float
    potassium_g: float
    chloride_g: float
    vitamin_a_iu: float
    vitamin_d_iu: float
    vitamin_e_iu: float
    omega_3_g: float  # estimated
    starch_load_warnings: List[str] = []


class GapExcess(BaseModel):
    """Individual nutrient gap/excess analysis"""

    nutrient_name: str
    required: float
    actual: float
    delta: float  # positive = deficit, negative = excess
    percent_of_requirement: float
    severity: str  # "adequate", "marginal", "deficient", "excessive"
    unit: str


class Recommendation(BaseModel):
    """Structured nutrition recommendation"""

    title: str
    impact_estimate: str
    why: str
    how_to_apply: str
    risk_notes: str
    discipline_tag: Optional[str] = None
    citations: str


class HorseProfile(BaseModel):
    """Horse profile for calculations (enhanced)"""

    id: int
    name: str
    weight_kg: float
    age_years: Optional[float] = None
    activity_level: str  # light, moderate, heavy, very_heavy
    life_stage: str
    body_condition_score: Optional[float] = None
    discipline: Optional[str] = None  # jumping, dressage, endurance, racing
    climate: Optional[str] = None  # hot, temperate, cold
    pasture_access: bool = True


class DietComponent(BaseModel):
    """Individual diet component"""

    name: str
    amount_kg: float
    dry_matter_percent: float
    de_mcal_per_kg: Optional[float] = None
    crude_protein_percent: Optional[float] = None
    crude_fat_percent: Optional[float] = None
    starch_percent: Optional[float] = None
    calcium_percent: Optional[float] = None
    phosphorus_percent: Optional[float] = None
    magnesium_percent: Optional[float] = None
    potassium_percent: Optional[float] = None
    sodium_percent: Optional[float] = None
    vitamin_a_iu_per_kg: Optional[float] = None
    vitamin_d_iu_per_kg: Optional[float] = None
    vitamin_e_iu_per_kg: Optional[float] = None


class DietInput(BaseModel):
    """Complete diet input for analysis"""

    forages: List[DietComponent] = []
    feeds: List[DietComponent] = []
    supplements: List[DietComponent] = []
    oils_ml_per_day: float = 0.0
    salt_g_per_day: float = 0.0
    meals_per_day: int = 2


def estimate_requirements(horse: HorseProfile) -> DetailedRequirements:
    """
    Calculate comprehensive nutritional requirements for a horse based on
    body weight, activity level, discipline, and environmental factors.

    Uses metabolic weight scaling (BW^0.75) for energy requirements and
    linear scaling for most other nutrients, with adjustments for workload,
    climate, and discipline-specific needs.

    Args:
        horse: Complete horse profile with weight, activity, discipline

    Returns:
        Comprehensive nutritional requirements with discipline hints
    """
    bw_kg = horse.weight_kg
    activity = horse.activity_level.lower()
    discipline = horse.discipline.lower() if horse.discipline else None
    climate = horse.climate.lower() if horse.climate else "temperate"

    # DE calculation: 16.7 Mcal/day maintenance for 500kg, scale by (BW/500)^0.75
    base_de_mcal = 16.7 * ((bw_kg / 500) ** 0.75)

    # Work multipliers
    work_multipliers = {"light": 1.2, "moderate": 1.4, "heavy": 1.6, "very_heavy": 1.8}
    work_mult = work_multipliers.get(activity, 1.2)
    total_de_mcal = base_de_mcal * work_mult

    # CP requirements: 630g maintenance for 500kg, scale to work level
    base_cp_g = 630 * (bw_kg / 500)
    if activity == "light":
        cp_mult = 1.1
    elif activity == "moderate":
        cp_mult = 1.2
    elif activity == "heavy":
        cp_mult = 1.4  # ~800-1000g for 500kg
    else:  # very_heavy
        cp_mult = 1.6

    total_crude_protein_g = base_cp_g * cp_mult

    # Lysine target = CP_g * 0.043
    lysine_g = total_crude_protein_g * (LYSINE_CP_RATIO / 100)

    # Macro minerals for 500kg heavy, scale by BW
    scale_factor = bw_kg / 500
    calcium_g = 40 * scale_factor
    phosphorus_g = 29 * scale_factor
    magnesium_g = 10 * scale_factor

    # Na/K/Cl scale by both BW and workload
    work_scale = 1.0 + (work_mult - 1.0) * 0.5  # Moderate scaling for electrolytes
    climate_bonus = 1.15 if climate == "hot" else 1.0

    sodium_g = 30 * scale_factor * work_scale * climate_bonus
    potassium_g = 50 * scale_factor * work_scale * climate_bonus
    chloride_g = 45 * scale_factor * work_scale * climate_bonus

    # Vitamin E requirements
    vit_e_base = {"light": 600, "moderate": 800, "heavy": 1200, "very_heavy": 1600}
    vitamin_e_iu = vit_e_base.get(activity, 800)
    # +20% if no pasture access (lack of natural vitamin E)
    if not horse.pasture_access:
        vitamin_e_iu = int(vitamin_e_iu * 1.2)

    # Discipline hints for UI
    discipline_hints = {}
    if discipline == "jumping" or discipline == "eventing":
        discipline_hints["ulcer_risk"] = "high"
        discipline_hints["joint_support"] = "recommend_msm_omega3"
        discipline_hints["protein_quality"] = "emphasize"
    elif discipline == "dressage":
        discipline_hints["starch_tolerance"] = "low"
        discipline_hints["amino_acids"] = "critical"
        discipline_hints["calm_energy"] = "preferred"
    elif discipline == "endurance":
        discipline_hints["fat_adaptation"] = "beneficial"
        discipline_hints["electrolyte_plan"] = "critical"
        discipline_hints["fiber_sources"] = "emphasize"
    elif discipline == "racing":
        discipline_hints["grain_timing"] = "strict_pre_work_rules"
        discipline_hints["alfalfa_timing"] = "pre_work_beneficial"
        discipline_hints["fast_energy"] = "required"

    return DetailedRequirements(
        horse_id=horse.id,
        total_de_mcal=total_de_mcal,
        total_crude_protein_g=total_crude_protein_g,
        lysine_g=lysine_g,
        calcium_g=calcium_g,
        phosphorus_g=phosphorus_g,
        magnesium_g=magnesium_g,
        sodium_g=sodium_g,
        potassium_g=potassium_g,
        chloride_g=chloride_g,
        vitamin_e_iu=vitamin_e_iu,
        discipline_hints=discipline_hints,
    )


def analyze_intake(diet: DietInput, horse_bw_kg: float) -> DetailedIntake:
    """
    Analyze nutritional intake from a complete diet, converting as-fed amounts
    to dry matter and calculating total nutritional contribution.

    Flags high starch loads and excessive meal sizes that may pose digestive risks.

    Args:
        diet: Complete diet composition with forages, feeds, supplements
        horse_bw_kg: Horse body weight for starch load calculations

    Returns:
        Comprehensive intake analysis with safety warnings
    """
    # Initialize totals
    total_de_mcal = 0.0
    total_crude_protein_g = 0.0
    total_dry_matter_kg = 0.0
    lysine_g = 0.0
    calcium_g = 0.0
    phosphorus_g = 0.0
    magnesium_g = 0.0
    sodium_g = 0.0
    potassium_g = 0.0
    chloride_g = 0.0
    vitamin_a_iu = 0.0
    vitamin_d_iu = 0.0
    vitamin_e_iu = 0.0
    omega_3_g = 0.0
    starch_load_warnings = []

    # Process all diet components
    all_components = diet.forages + diet.feeds + diet.supplements

    for component in all_components:
        # Convert to dry matter
        dm_kg = component.amount_kg * (component.dry_matter_percent / 100)
        total_dry_matter_kg += dm_kg

        # Energy
        if component.de_mcal_per_kg:
            total_de_mcal += dm_kg * component.de_mcal_per_kg

        # Protein
        if component.crude_protein_percent:
            cp_kg = dm_kg * (component.crude_protein_percent / 100)
            total_crude_protein_g += cp_kg * 1000  # kg to g
            lysine_g += cp_kg * 1000 * (LYSINE_CP_RATIO / 100)

        # Macrominerals (convert % to g/day)
        if component.calcium_percent:
            calcium_g += dm_kg * (component.calcium_percent / 100) * 1000
        if component.phosphorus_percent:
            phosphorus_g += dm_kg * (component.phosphorus_percent / 100) * 1000
        if component.magnesium_percent:
            magnesium_g += dm_kg * (component.magnesium_percent / 100) * 1000
        if component.potassium_percent:
            potassium_g += dm_kg * (component.potassium_percent / 100) * 1000
        if component.sodium_percent:
            sodium_g += dm_kg * (component.sodium_percent / 100) * 1000

        # Estimate chloride (typically 1.5x sodium in feeds)
        if component.sodium_percent:
            chloride_g += dm_kg * (component.sodium_percent / 100) * 1000 * 1.5

        # Vitamins
        if component.vitamin_a_iu_per_kg:
            vitamin_a_iu += dm_kg * component.vitamin_a_iu_per_kg
        if component.vitamin_d_iu_per_kg:
            vitamin_d_iu += dm_kg * component.vitamin_d_iu_per_kg
        if component.vitamin_e_iu_per_kg:
            vitamin_e_iu += dm_kg * component.vitamin_e_iu_per_kg

        # Starch load checking
        if component.starch_percent and component in diet.feeds:
            starch_per_meal = (
                component.amount_kg
                * (component.starch_percent / 100)
                / diet.meals_per_day
            )
            meal_size_percent_bw = (
                (component.amount_kg / diet.meals_per_day) / horse_bw_kg * 100
            )
            starch_load_g_per_kg_bw = (starch_per_meal * 1000) / horse_bw_kg

            # Flag high meal sizes (>0.5% BW concentrate)
            if meal_size_percent_bw > SAFE_GRAIN_MEAL_PERCENT_BW:
                starch_load_warnings.append(
                    f"{component.name}: Meal size {meal_size_percent_bw:.1f}% BW exceeds 0.5% BW limit"
                )

            # Flag high starch loads (>2 g/kg BW per meal)
            if starch_load_g_per_kg_bw > STARCH_LIMIT_G_PER_KG_BW:
                starch_load_warnings.append(
                    f"{component.name}: Starch load {starch_load_g_per_kg_bw:.1f} g/kg BW exceeds 2.0 g/kg BW limit"
                )

    # Add oil contributions
    if diet.oils_ml_per_day > 0:
        oil_kg = (diet.oils_ml_per_day * OIL_DENSITY) / 1000
        total_de_mcal += oil_kg * OIL_ENERGY_DENSITY
        # Estimate omega-3 (assumes 10% omega-3 in mixed oil)
        omega_3_g = oil_kg * 100  # rough estimate

    # Add salt
    sodium_g += diet.salt_g_per_day * 0.4  # Salt is ~40% sodium
    chloride_g += diet.salt_g_per_day * 0.6  # Salt is ~60% chloride

    return DetailedIntake(
        total_de_mcal=total_de_mcal,
        total_crude_protein_g=total_crude_protein_g,
        total_dry_matter_kg=total_dry_matter_kg,
        lysine_g=lysine_g,
        calcium_g=calcium_g,
        phosphorus_g=phosphorus_g,
        magnesium_g=magnesium_g,
        sodium_g=sodium_g,
        potassium_g=potassium_g,
        chloride_g=chloride_g,
        vitamin_a_iu=vitamin_a_iu,
        vitamin_d_iu=vitamin_d_iu,
        vitamin_e_iu=vitamin_e_iu,
        omega_3_g=omega_3_g,
        starch_load_warnings=starch_load_warnings,
    )


def compare(intake: DetailedIntake, reqs: DetailedRequirements) -> List[GapExcess]:
    """
    Compare nutritional intake against requirements to identify
    deficiencies and excesses with severity classifications.

    Args:
        intake: Calculated nutritional intake
        reqs: Calculated nutritional requirements

    Returns:
        List of gap/excess analyses for each nutrient
    """
    comparisons = []

    # Define nutrient comparisons with appropriate units and severity thresholds
    nutrients = [
        ("DE Energy", reqs.total_de_mcal, intake.total_de_mcal, "Mcal"),
        (
            "Crude Protein",
            reqs.total_crude_protein_g,
            intake.total_crude_protein_g,
            "g",
        ),
        ("Lysine", reqs.lysine_g, intake.lysine_g, "g"),
        ("Calcium", reqs.calcium_g, intake.calcium_g, "g"),
        ("Phosphorus", reqs.phosphorus_g, intake.phosphorus_g, "g"),
        ("Magnesium", reqs.magnesium_g, intake.magnesium_g, "g"),
        ("Sodium", reqs.sodium_g, intake.sodium_g, "g"),
        ("Potassium", reqs.potassium_g, intake.potassium_g, "g"),
        ("Chloride", reqs.chloride_g, intake.chloride_g, "g"),
        ("Vitamin E", reqs.vitamin_e_iu, intake.vitamin_e_iu, "IU"),
    ]

    for nutrient_name, required, actual, unit in nutrients:
        delta = required - actual  # positive = deficit
        percent_of_req = (actual / required * 100) if required > 0 else 0

        # Determine severity
        if percent_of_req >= 95 and percent_of_req <= 150:
            severity = "adequate"
        elif percent_of_req >= 80 and percent_of_req < 95:
            severity = "marginal"
        elif percent_of_req < 80:
            severity = "deficient"
        else:
            severity = "excessive"

        comparisons.append(
            GapExcess(
                nutrient_name=nutrient_name,
                required=required,
                actual=actual,
                delta=delta,
                percent_of_requirement=percent_of_req,
                severity=severity,
                unit=unit,
            )
        )

    return comparisons


def recommend(
    intake: DetailedIntake,
    reqs: DetailedRequirements,
    horse: HorseProfile,
    diet: DietInput,
) -> List[Recommendation]:
    """
    Generate priority-based feeding recommendations based on nutritional
    gaps, horse characteristics, and discipline-specific requirements.

    Follows professional equine nutrition guidelines with safety considerations
    and practical implementation advice.

    Args:
        intake: Current nutritional intake analysis
        reqs: Calculated nutritional requirements
        horse: Horse profile with discipline and characteristics
        diet: Current diet composition

    Returns:
        List of prioritized recommendations with implementation details
    """
    recommendations = []
    gaps = compare(intake, reqs)
    discipline = horse.discipline.lower() if horse.discipline else None

    # Create gap lookup for easy access
    gap_lookup = {gap.nutrient_name: gap for gap in gaps}

    # Priority 1: Energy deficit
    energy_gap = gap_lookup.get("DE Energy")
    if energy_gap and energy_gap.severity in ["deficient", "marginal"]:
        energy_deficit = energy_gap.delta

        # Calculate current forage intake
        current_forage_kg = sum(f.amount_kg for f in diet.forages)
        target_forage_percent_bw = min(
            2.5, current_forage_kg / horse.weight_kg * 100 + 0.5
        )

        recommendations.append(
            Recommendation(
                title=f"Address Energy Deficit of {energy_deficit:.1f} Mcal/day",
                impact_estimate=f"Will meet {energy_gap.percent_of_requirement + (energy_deficit/reqs.total_de_mcal*100):.0f}% of energy requirement",
                why=f"Current intake provides only {energy_gap.percent_of_requirement:.0f}% of required energy for {horse.activity_level} work",
                how_to_apply=f"1) Increase quality forage to {target_forage_percent_bw:.1f}% BW (~{target_forage_percent_bw * horse.weight_kg / 100:.1f} kg/day), 2) Add 240ml oil daily (~2.0 Mcal), 3) Add concentrate respecting 0.5% BW meal limits",
                risk_notes="Monitor body condition score. Large concentrate meals increase colic and laminitis risk",
                discipline_tag=discipline,
                citations="NRC 2007 Nutrient Requirements of Horses; Harris et al. 2017 Equine Nutrition and Feeding",
            )
        )

    # Priority 2: Electrolyte/Sodium management
    sodium_gap = gap_lookup.get("Sodium")
    if sodium_gap and horse.activity_level in ["heavy", "very_heavy"]:
        target_nacl_g = 56 if horse.climate == "hot" else 28  # g NaCl per day

        recommendations.append(
            Recommendation(
                title=f"Optimize Electrolyte Management for {horse.activity_level.title()} Work",
                impact_estimate="Maintains hydration and prevents electrolyte imbalance during exercise",
                why=f"Heavy work in {horse.climate or 'temperate'} conditions requires {target_nacl_g}g NaCl daily",
                how_to_apply=f"Provide {target_nacl_g//2}g salt pre-work and {target_nacl_g//2}g post-work. Mix into feed, never provide sole electrolytes in water source",
                risk_notes="Monitor water intake. Excessive electrolytes without adequate water can cause impaction",
                discipline_tag=discipline,
                citations="NRC 2007; Marlin & Nankervis 2002 Equine Exercise Physiology",
            )
        )

    # Priority 3: Vitamin E deficiency
    vit_e_gap = gap_lookup.get("Vitamin E")
    if vit_e_gap and vit_e_gap.severity in ["deficient", "marginal"]:
        vit_e_deficit = vit_e_gap.delta

        recommendations.append(
            Recommendation(
                title=f"Address Vitamin E Deficiency ({vit_e_deficit:.0f} IU deficit)",
                impact_estimate="Supports muscle function and reduces exercise-induced oxidative stress",
                why=f"Current intake {vit_e_gap.percent_of_requirement:.0f}% of requirement. Critical for athletic horses",
                how_to_apply=f"Add natural vitamin E supplement: {min(1200, vit_e_deficit + 400):.0f} IU daily. Verify selenium <5mg/day total",
                risk_notes="Synthetic vitamin E less effective. Check selenium levels - excess selenium toxic",
                discipline_tag=discipline,
                citations="Williams et al. 2004 Antioxidants in Horse Nutrition; NRC 2007",
            )
        )

    # Priority 4: Amino acid (lysine) optimization
    lysine_gap = gap_lookup.get("Lysine")
    if lysine_gap and lysine_gap.severity in ["deficient", "marginal"]:
        lysine_deficit = lysine_gap.delta

        recommendations.append(
            Recommendation(
                title=f"Improve Amino Acid Profile ({lysine_deficit:.1f}g lysine deficit)",
                impact_estimate="Supports muscle development and recovery from training",
                why="Lysine is first limiting amino acid in most equine diets, critical for protein synthesis",
                how_to_apply=f"Add 1-2 kg alfalfa hay daily OR 0.1-0.2 kg protein balancer feed. Target additional {lysine_deficit:.1f}g lysine",
                risk_notes="Avoid excessive protein in endurance horses (increases heat production)",
                discipline_tag=discipline,
                citations="Ott & Kivipelto 2002 Protein Requirements; Graham-Thiers & Kronfeld 2005",
            )
        )

    # Priority 5: Ca:P ratio correction
    ca_gap = gap_lookup.get("Calcium")
    p_gap = gap_lookup.get("Phosphorus")
    if ca_gap and p_gap:
        ca_p_ratio = (
            intake.calcium_g / intake.phosphorus_g if intake.phosphorus_g > 0 else 0
        )

        if ca_p_ratio < 1.5 or ca_p_ratio > 2.0:
            recommendations.append(
                Recommendation(
                    title=f"Correct Ca:P Ratio (currently {ca_p_ratio:.1f}:1, target 1.5-2.0:1)",
                    impact_estimate="Prevents developmental orthopedic disease and metabolic bone issues",
                    why="Calcium:Phosphorus imbalance affects mineral absorption and bone development",
                    how_to_apply="Increase alfalfa (high Ca) or add limestone if low Ca. Reduce bran/grain if high P",
                    risk_notes="Severe imbalances can cause nutritional secondary hyperparathyroidism",
                    discipline_tag=discipline,
                    citations="NRC 2007; Lewis 1995 Equine Clinical Nutrition",
                )
            )

    # Priority 6: Starch load management
    if intake.starch_load_warnings:
        recommendations.append(
            Recommendation(
                title="Reduce Digestive Risk from High Starch Loads",
                impact_estimate="Reduces colic, laminitis, and hindgut acidosis risk",
                why=f"Detected {len(intake.starch_load_warnings)} starch load violations: "
                + "; ".join(intake.starch_load_warnings[:2]),
                how_to_apply="Split grain into smaller, more frequent meals. Replace some grain with fat (oil) and fiber sources (beet pulp, soy hulls)",
                risk_notes="High starch meals are primary risk factor for laminitis in athletic horses",
                discipline_tag=discipline,
                citations="Hoffman et al. 2009 Carbohydrate Metabolism; Bailey et al. 2002",
            )
        )

    # Priority 7: Discipline-specific overlays
    if discipline == "jumping" or discipline == "eventing":
        recommendations.append(
            Recommendation(
                title="Jumping/Eventing Specific Support",
                impact_estimate="Supports joint health and gastric protection during intensive training",
                why="High-impact disciplines benefit from joint support and ulcer prevention",
                how_to_apply="Consider MSM 10-20g daily for joints, omega-3 DHA 2-4g daily. Monitor for gastric ulcers",
                risk_notes="Up to 90% of sport horses develop gastric ulcers. Regular gastroscopy recommended",
                discipline_tag=discipline,
                citations="Andrews et al. 1999 Gastric Ulcers; Oke 2010 Joint Supplements",
            )
        )

    elif discipline == "dressage":
        recommendations.append(
            Recommendation(
                title="Dressage-Specific Nutrition Strategy",
                impact_estimate="Provides calm, sustained energy for collection and precision work",
                why="Dressage requires mental focus and sustained muscle control without excitability",
                how_to_apply="Emphasize low-starch diet (<20% of DE from starch), prioritize amino acid quality, consider magnesium supplementation for relaxation",
                risk_notes="High-starch diets can cause excitability affecting performance precision",
                discipline_tag=discipline,
                citations="Harris 2009 Feeding for Performance; Vervuert & Coenen 2006",
            )
        )

    elif discipline == "endurance":
        recommendations.append(
            Recommendation(
                title="Endurance Fat Adaptation Strategy",
                impact_estimate="Improves metabolic efficiency and delays glycogen depletion during long rides",
                why="Endurance exercise benefits from fat adaptation and superior electrolyte management",
                how_to_apply="Increase fat to 200-400ml oil daily, emphasize beet pulp/soy hulls, develop comprehensive electrolyte protocol",
                risk_notes="Fat adaptation requires 6-8 weeks. Monitor electrolyte losses during competition",
                discipline_tag=discipline,
                citations="Lawrence et al. 1995 Fat Feeding; Dunnett et al. 2002 Electrolyte Balance",
            )
        )

    elif discipline == "racing":
        recommendations.append(
            Recommendation(
                title="Racing Performance Nutrition Protocol",
                impact_estimate="Optimizes glycogen availability and prevents digestive stress during racing",
                why="Racing requires rapid energy availability with minimal digestive tract fill",
                how_to_apply="No large grain meals <4 hours pre-race. Alfalfa hay 2-4 hours pre-race beneficial. Time post-race feeding carefully",
                risk_notes="Grain timing critical - digestive issues during racing can be fatal",
                discipline_tag=discipline,
                citations="Pagan 1998 Racing Nutrition; Lawrence 2008 Pre-Exercise Feeding",
            )
        )

    return recommendations
