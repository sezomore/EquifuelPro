from typing import List, Optional, TYPE_CHECKING
if TYPE_CHECKING:
    from sqlalchemy.orm import Session
from datetime import datetime, timedelta
from .schemas import (
    HorseProfile, DietInput, Requirements, Intake, GapExcess, Recommendation, RequirementOverrides
)
from .requirements import get_discipline_presets
from .schemas_schedule import Schedule
from .constants import (
    DEFAULT_DM, LysineFracOfCP, OIL_MCAL_PER_KG, ML_TO_G_OIL,
    SAFE_GRAIN_MEAL_FRACTION_BW, STARCH_LIMIT_G_PER_KG_BW
)

def _mbw(weight_kg: float) -> float:
    return (weight_kg / 500.0) ** 0.75

def estimate_requirements(horse: HorseProfile, overrides: Optional[RequirementOverrides] = None) -> Requirements:
    base_de = 16.7 * _mbw(horse.weight_kg)
    mult = {"maintenance":1.0,"light":1.2,"moderate":1.4,"heavy":1.6,"very_heavy":1.8}[horse.workload_level]
    de = base_de * mult

    base_cp = 630.0 * _mbw(horse.weight_kg)
    cp = base_cp * (1.0 + (mult - 1.0) * 0.5)
    lys = cp * LysineFracOfCP

    weight_scale = horse.weight_kg / 500.0
    ca = 40.0 * weight_scale
    p  = 29.0 * weight_scale
    na = 30.0 * weight_scale
    k  = 50.0 * weight_scale
    cl = 45.0 * weight_scale

    # Get discipline presets
    presets = get_discipline_presets()
    
    # Calculate sweat multiplier with discipline adjustments
    base_sweat_mult = presets["base_sweat_multipliers"][horse.workload_level]
    
    # Apply discipline-specific adjustment if discipline is set
    if horse.discipline and horse.discipline in presets["discipline_adjustments"]:
        discipline_adj = presets["discipline_adjustments"][horse.discipline]["sweat_mult_adjustment"]
        sweat_mult = base_sweat_mult * discipline_adj
    else:
        sweat_mult = base_sweat_mult
    
    # Apply hot climate multiplier
    if horse.climate == "hot":
        sweat_mult *= presets["hot_climate_multiplier"]
    
    # Apply override if provided (overrides take precedence)
    if overrides and overrides.sweat_mult is not None:
        sweat_mult = overrides.sweat_mult
    
    na *= sweat_mult; k *= sweat_mult; cl *= sweat_mult

    # Calculate vitamin E with discipline adjustments
    base_vit_e = presets["base_vitamin_e_targets"][horse.workload_level]
    
    # Apply discipline-specific adjustment if discipline is set
    if horse.discipline and horse.discipline in presets["discipline_adjustments"]:
        discipline_adj = presets["discipline_adjustments"][horse.discipline]["vit_e_adjustment"]
        vit_e = int(base_vit_e * discipline_adj)
    else:
        vit_e = base_vit_e
    
    # Apply override if provided (overrides take precedence)
    if overrides and overrides.vit_e_iu is not None:
        vit_e = overrides.vit_e_iu

    return Requirements(
        de_mcal_per_day=de,
        cp_g_per_day=cp,
        lysine_g_per_day=lys,
        ca_g_per_day=ca,
        p_g_per_day=p,
        na_g_per_day=na,
        k_g_per_day=k,
        cl_g_per_day=cl,
        vit_e_iu_per_day=vit_e
    )

def analyze_intake(diet: DietInput, horse_weight_kg: float, db: "Session" = None) -> Intake:
    de = cp = lys = ca = p = na = k = cl = vit_e = se = vit_a = 0.0
    starch_warnings: List[str] = []
    flagged_supplements: List[str] = []

    for comp in [*diet.forages, *diet.feeds]:
        # Check if component uses specific lot analysis
        lot_values = None
        if hasattr(comp, 'analysis_json') and comp.analysis_json and db:
            lot_id = comp.analysis_json.get("lot_id")
            if lot_id:
                from .models import ForageLot
                lot = db.query(ForageLot).filter(ForageLot.id == lot_id).first()
                if lot:
                    lot_values = {
                        'dm_percent': lot.dm_percent,
                        'de_mcal_per_kg': lot.de_mcal_per_kg,
                        'crude_protein_percent': lot.cp_percent,
                        'calcium_percent': lot.ca_percent,
                        'phosphorus_percent': lot.p_percent,
                        'potassium_percent': lot.k_percent,
                        'sodium_percent': lot.na_percent,
                        'chloride_percent': lot.cl_percent
                    }
        
        # Use lot values if available, otherwise use component defaults
        if lot_values:
            dm_pct = lot_values['dm_percent']
            de_mcal_per_kg = lot_values['de_mcal_per_kg']
            cp_pct = lot_values['crude_protein_percent']
            ca_pct = lot_values['calcium_percent']
            p_pct = lot_values['phosphorus_percent']
            k_pct = lot_values.get('potassium_percent')
            na_pct = lot_values.get('sodium_percent')
            cl_pct = lot_values.get('chloride_percent')
        else:
            dm_pct = comp.dm_percent if comp.dm_percent else 90.0
            de_mcal_per_kg = comp.de_mcal_per_kg
            cp_pct = comp.crude_protein_percent
            ca_pct = comp.calcium_percent
            p_pct = comp.phosphorus_percent
            k_pct = getattr(comp, 'potassium_percent', None)
            na_pct = getattr(comp, 'sodium_percent', None)
            cl_pct = getattr(comp, 'chloride_percent', None)
        
        dm_kg = comp.amount_kg_asfed_per_day * (dm_pct / 100.0)
        
        if de_mcal_per_kg:
            de += dm_kg * de_mcal_per_kg
        if cp_pct:
            cp_comp_g = dm_kg * (cp_pct / 100.0) * 1000.0
            cp += cp_comp_g
            lys += cp_comp_g * LysineFracOfCP
        if ca_pct:
            ca += dm_kg * (ca_pct / 100.0) * 1000.0
        if p_pct:
            p += dm_kg * (p_pct / 100.0) * 1000.0
        if k_pct:
            k += dm_kg * (k_pct / 100.0) * 1000.0
        if na_pct:
            na += dm_kg * (na_pct / 100.0) * 1000.0
        if cl_pct:
            cl += dm_kg * (cl_pct / 100.0) * 1000.0

        if comp.starch_percent:
            starch_g = comp.amount_kg_asfed_per_day * (comp.starch_percent / 100.0) * 1000.0
            per_meal = starch_g / 2.0
            if per_meal > STARCH_LIMIT_G_PER_KG_BW * horse_weight_kg:
                starch_warnings.append(f"{comp.name}: estimated per-meal starch {per_meal:.0f} g exceeds {STARCH_LIMIT_G_PER_KG_BW} g/kg BW")

    # Check for competition restrictions - batch lookup all supplement IDs
    if db and diet.supplements:
        from .models import LibrarySupplement
        # Get all supplement IDs at once
        supplement_ids = [s.supplement_id for s in diet.supplements if hasattr(s, 'supplement_id')]
        if supplement_ids:
            # Batch query for all supplements to avoid N queries
            flagged_records = db.query(LibrarySupplement).filter(
                LibrarySupplement.id.in_(supplement_ids),
                LibrarySupplement.doping_flag_bool == True
            ).all()
            flagged_names_by_id = {record.id: record.name for record in flagged_records}
            # Add flagged supplement names to the list
            for s in diet.supplements:
                if hasattr(s, 'supplement_id') and s.supplement_id in flagged_names_by_id:
                    flagged_supplements.append(flagged_names_by_id[s.supplement_id])

    for s in diet.supplements:
        
        a = s.actives_json or {}
        if "vitE_IU" in a:
            vit_e += float(a["vitE_IU"])
        if "NaCl_g" in a:
            nacl = float(a["NaCl_g"])
            na += nacl * 0.393
            cl += nacl * 0.607
        if "oil_ml" in a:
            oil_ml = float(a["oil_ml"])
            de += (oil_ml * ML_TO_G_OIL / 1000.0) * OIL_MCAL_PER_KG
        if "Se_mg" in a:
            se += float(a["Se_mg"])
        if "vitA_IU" in a:
            vit_a += float(a["vitA_IU"])

    return Intake(
        de_mcal_per_day=de, cp_g_per_day=cp, lysine_g_per_day=lys,
        ca_g_per_day=ca, p_g_per_day=p, na_g_per_day=na, k_g_per_day=k, cl_g_per_day=cl,
        vit_e_iu_per_day=vit_e, se_mg_per_day=se, vit_a_iu_per_day=vit_a, 
        starch_warnings=starch_warnings, flagged_supplements=flagged_supplements
    )

def compare(intake: Intake, req: Requirements) -> List[GapExcess]:
    pairs = [
        ("DE", intake.de_mcal_per_day - req.de_mcal_per_day),
        ("CP", intake.cp_g_per_day - req.cp_g_per_day),
        ("Lysine", intake.lysine_g_per_day - req.lysine_g_per_day),
        ("Calcium", intake.ca_g_per_day - req.ca_g_per_day),
        ("Phosphorus", intake.p_g_per_day - req.p_g_per_day),
        ("Sodium", intake.na_g_per_day - req.na_g_per_day),
        ("Potassium", intake.k_g_per_day - req.k_g_per_day),
        ("Chloride", intake.cl_g_per_day - req.cl_g_per_day),
        ("Vitamin E", intake.vit_e_iu_per_day - req.vit_e_iu_per_day),
    ]
    out: List[GapExcess] = []
    for n, d in pairs:
        status = "ok"
        if d < -1e-6: status = "deficit"
        elif d > 1e-6: status = "excess"
        out.append(GapExcess(nutrient=n, status=status, delta=d))
    return out

def recommend(intake: Intake, req: Requirements, horse: HorseProfile, diet: DietInput, schedule: Optional[Schedule] = None) -> List[Recommendation]:
    recs: List[Recommendation] = []

    de_gap = req.de_mcal_per_day - intake.de_mcal_per_day
    if de_gap > 0.5:
        recs.append(Recommendation(
            title="Increase energy safely (forage first, then fat)",
            impact_estimate={"DE_Mcal_per_day": de_gap},
            why="Current DE intake is below requirement for the workload.",
            how_to_apply="Offer more hay up to ~2–2.5% BW as-fed; add 120–240 ml/day oil over 1–2 weeks if needed.",
            risk_notes="Introduce fat gradually; ensure Vit E ~800–1200 IU/day.",
            discipline_tag=horse.discipline,
            citations="High-fat diets spare glycogen; reduce heat."
        ))

    # Removed duplicate salt recommendation - handled by Daily Salt Baseline below

    if intake.vit_e_iu_per_day < req.vit_e_iu_per_day:
        recs.append(Recommendation(
            title="Add Vitamin E for muscle recovery",
            impact_estimate={"vitE_IU_per_day": req.vit_e_iu_per_day - intake.vit_e_iu_per_day},
            why="Antioxidant support for working muscles.",
            how_to_apply="Top-dress 800–1200 IU/day natural Vitamin E; more if no pasture."
        ))

    if intake.lysine_g_per_day < req.lysine_g_per_day:
        recs.append(Recommendation(
            title="Boost essential amino acids (lysine)",
            impact_estimate={"lysine_g_per_day": req.lysine_g_per_day - intake.lysine_g_per_day},
            why="Supports topline and muscle repair.",
            how_to_apply="Add 1–2 kg/day alfalfa or 0.1–0.2 kg/day protein balancer."
        ))

    for w in intake.starch_warnings:
        recs.append(Recommendation(
            title="Reduce per-meal starch load",
            impact_estimate={},
            why=w,
            how_to_apply="Split into smaller meals; replace some starch with fat/fiber; avoid large grain <4h pre-work."
        ))

    # Salt & Electrolyte baseline recommendations - always evaluate before returning
    if intake.na_g_per_day < req.na_g_per_day or horse.workload_level in ["moderate", "heavy", "very_heavy"]:
        recs.append(Recommendation(
            title="Daily Salt Baseline",
            impact_estimate={"Na_g_per_day": max(0, req.na_g_per_day - intake.na_g_per_day)},
            why="Working horses need consistent salt supplementation for sweat replacement and water balance.",
            how_to_apply="Top-dress 28–56 g NaCl/day (2–4 Tbsp) in heavy/hot work; free-choice water.",
            discipline_tag=horse.discipline
        ))

    # Add electrolyte plan if schedule exists with work blocks
    if schedule and schedule.work_blocks:
        recs.append(Recommendation(
            title="Electrolyte plan for work days",
            impact_estimate={},
            why="Targeted electrolyte support around intense exercise prevents dehydration and maintains performance.",
            how_to_apply="Dose electrolyte night before & morning of intense work; small doses after. Never make electrolyte the only water.",
            discipline_tag=horse.discipline
        ))

    return recs

def check_timing(diet: DietInput, schedule: Optional[Schedule], bw_kg: float) -> List[str]:
    """Check for timing conflicts between grain meals and work blocks"""
    warnings: List[str] = []
    
    if not schedule or not schedule.work_blocks or not schedule.meals:
        return warnings
    
    # Find meals that contain grain (feeds with starch > 0 or any non-forage feed)
    grain_meals = []
    for meal in schedule.meals:
        has_grain = False
        
        # Check if any feeds in the diet contain grain
        for feed in diet.feeds:
            # Assume grain if starch_percent > 0 or if type is not "forage"
            is_grain = False
            if hasattr(feed, 'starch_percent') and feed.starch_percent and feed.starch_percent > 0:
                is_grain = True
            elif not hasattr(feed, 'type') or feed.type != "forage":
                is_grain = True
            
            if is_grain:
                has_grain = True
                break
        
        if has_grain:
            grain_meals.append(meal)
    
    if not grain_meals:
        return warnings
    
    # Check each work block against grain meals
    for work_time_str in schedule.work_blocks:
        try:
            work_hour, work_min = map(int, work_time_str.split(':'))
            work_time = datetime(2024, 1, 1, work_hour, work_min)
            
            for meal in grain_meals:
                meal_hour, meal_min = map(int, meal.time_24h.split(':'))
                meal_time = datetime(2024, 1, 1, meal_hour, meal_min)
                
                # Calculate time difference (work time - meal time)
                time_diff = work_time - meal_time
                
                # Handle day boundary crossover
                if time_diff.total_seconds() < 0:
                    time_diff = timedelta(days=1) + time_diff
                
                hours_diff = time_diff.total_seconds() / 3600
                
                # Warn if work occurs within 4 hours after grain meal
                if 0 < hours_diff < 4:
                    warnings.append(
                        f"Work at {work_time_str} occurs {hours_diff:.1f}h after grain; avoid grain <4h pre-work."
                    )
                    
        except (ValueError, IndexError):
            # Skip malformed time strings
            continue
    
    return warnings