"""
Tests for equine nutrition calculation engine

Tests core nutrition functions with realistic horse profiles
from different disciplines (jumping, endurance, dressage).
"""

import pytest
from app.engine import (
    estimate_requirements,
    analyze_intake,
    compare,
    recommend,
    HorseProfile,
    DietInput,
    DietComponent,
    DetailedRequirements,
    DetailedIntake
)


@pytest.fixture
def jumper_horse():
    """500kg warmblood jumper in heavy work"""
    return HorseProfile(
        id=1,
        name="Thunder",
        weight_kg=500.0,
        age_years=8.0,
        activity_level="heavy",
        life_stage="mature",
        body_condition_score=5.5,
        discipline="jumping",
        climate="temperate",
        pasture_access=True
    )


@pytest.fixture
def endurance_horse():
    """450kg Arabian in heavy endurance work"""
    return HorseProfile(
        id=2,
        name="Desert Wind",
        weight_kg=450.0,
        age_years=10.0,
        activity_level="heavy",
        life_stage="mature",
        body_condition_score=5.0,
        discipline="endurance",
        climate="hot",
        pasture_access=False
    )


@pytest.fixture
def dressage_horse():
    """550kg warmblood in moderate dressage training"""
    return HorseProfile(
        id=3,
        name="Elegance",
        weight_kg=550.0,
        age_years=12.0,
        activity_level="moderate",
        life_stage="mature",
        body_condition_score=6.0,
        discipline="dressage",
        climate="temperate",
        pasture_access=True
    )


@pytest.fixture
def basic_diet():
    """Basic hay and grain diet"""
    return DietInput(
        forages=[
            DietComponent(
                name="Timothy Hay",
                amount_kg=8.0,
                dry_matter_percent=90.0,
                de_mcal_per_kg=2.0,
                crude_protein_percent=8.0,
                calcium_percent=0.4,
                phosphorus_percent=0.2
            )
        ],
        feeds=[
            DietComponent(
                name="Sweet Feed",
                amount_kg=2.0,
                dry_matter_percent=90.0,
                de_mcal_per_kg=3.2,
                crude_protein_percent=12.0,
                starch_percent=25.0,
                calcium_percent=0.8,
                phosphorus_percent=0.6
            )
        ],
        supplements=[],
        oils_ml_per_day=100.0,
        salt_g_per_day=30.0,
        meals_per_day=3
    )


@pytest.fixture
def deficient_diet():
    """Diet with multiple deficiencies for testing recommendations"""
    return DietInput(
        forages=[
            DietComponent(
                name="Poor Quality Hay", 
                amount_kg=6.0,
                dry_matter_percent=85.0,
                de_mcal_per_kg=1.8,
                crude_protein_percent=6.0,
                calcium_percent=0.3,
                phosphorus_percent=0.15
            )
        ],
        feeds=[],
        supplements=[],
        oils_ml_per_day=0.0,
        salt_g_per_day=10.0,
        meals_per_day=2
    )


class TestEstimateRequirements:
    """Test requirement calculations for different horse profiles"""
    
    def test_jumper_requirements(self, jumper_horse):
        """Test requirement calculation for heavy work jumper"""
        reqs = estimate_requirements(jumper_horse)
        
        # Energy should be scaled for heavy work (1.6x multiplier)
        expected_base_de = 16.7 * ((500 / 500) ** 0.75)  # 16.7 Mcal base
        expected_de = expected_base_de * 1.6  # 26.72 Mcal
        
        assert isinstance(reqs, DetailedRequirements)
        assert reqs.horse_id == 1
        assert abs(reqs.total_de_mcal - expected_de) < 0.1
        
        # Heavy work protein should be elevated
        assert reqs.total_crude_protein_g > 800
        assert reqs.total_crude_protein_g < 1100
        
        # Lysine should be ~4.3% of protein
        expected_lysine = reqs.total_crude_protein_g * 0.043
        assert abs(reqs.lysine_g - expected_lysine) < 1.0
        
        # Heavy work vitamin E should be high
        assert reqs.vitamin_e_iu >= 1200
        
        # Should have jumping-specific discipline hints
        assert "ulcer_risk" in reqs.discipline_hints
        assert "joint_support" in reqs.discipline_hints
    
    def test_endurance_hot_climate(self, endurance_horse):
        """Test requirement calculation for endurance horse in hot climate"""
        reqs = estimate_requirements(endurance_horse)
        
        # Should scale for 450kg body weight
        expected_base_de = 16.7 * ((450 / 500) ** 0.75)
        expected_de = expected_base_de * 1.6  # heavy work multiplier
        
        assert abs(reqs.total_de_mcal - expected_de) < 0.5
        
        # Hot climate should increase electrolyte requirements
        base_sodium = 30 * (450 / 500) * 1.3 * 1.15  # BW scale, work scale, climate bonus
        assert reqs.sodium_g > base_sodium * 0.9  # Allow some tolerance
        
        # No pasture access should increase vitamin E
        assert reqs.vitamin_e_iu >= int(1200 * 1.2)  # +20% for no pasture
        
        # Should have endurance-specific discipline hints
        assert "fat_adaptation" in reqs.discipline_hints
        assert "electrolyte_plan" in reqs.discipline_hints
    
    def test_dressage_moderate_work(self, dressage_horse):
        """Test requirement calculation for moderate work dressage horse"""
        reqs = estimate_requirements(dressage_horse)
        
        # Moderate work multiplier (1.4x)
        expected_base_de = 16.7 * ((550 / 500) ** 0.75)
        expected_de = expected_base_de * 1.4
        
        assert abs(reqs.total_de_mcal - expected_de) < 0.5
        
        # Moderate work vitamin E (no pasture bonus since pasture_access=True)
        assert reqs.vitamin_e_iu == 800  # Base requirement for moderate work
        
        # Should have dressage-specific discipline hints
        assert "starch_tolerance" in reqs.discipline_hints
        assert "amino_acids" in reqs.discipline_hints


class TestAnalyzeIntake:
    """Test intake analysis and safety checking"""
    
    def test_basic_diet_analysis(self, basic_diet, jumper_horse):
        """Test analysis of basic hay and grain diet"""
        intake = analyze_intake(basic_diet, jumper_horse.weight_kg)
        
        # Should calculate dry matter correctly
        expected_dm = (8.0 * 0.9) + (2.0 * 0.9)  # hay + grain DM
        assert abs(intake.total_dry_matter_kg - expected_dm) < 0.1
        
        # Should calculate energy from all sources
        hay_de = 7.2 * 2.0  # 7.2 kg DM hay * 2.0 Mcal/kg
        grain_de = 1.8 * 3.2  # 1.8 kg DM grain * 3.2 Mcal/kg
        oil_de = (100 * 0.92 / 1000) * 8.8  # oil contribution
        expected_de = hay_de + grain_de + oil_de
        
        assert abs(intake.total_de_mcal - expected_de) < 0.5
        
        # Should calculate protein
        hay_cp = 7.2 * 0.08 * 1000  # g protein from hay
        grain_cp = 1.8 * 0.12 * 1000  # g protein from grain
        expected_cp = hay_cp + grain_cp
        
        assert abs(intake.total_crude_protein_g - expected_cp) < 10
        
        # Should have no starch warnings for this reasonable diet
        assert len(intake.starch_load_warnings) == 0
    
    def test_starch_load_warnings(self, jumper_horse):
        """Test starch load warning system"""
        high_starch_diet = DietInput(
            forages=[],
            feeds=[
                DietComponent(
                    name="High Starch Feed",
                    amount_kg=6.0,  # 3kg per meal = 0.6% BW per meal (too high)
                    dry_matter_percent=90.0,
                    de_mcal_per_kg=3.5,
                    crude_protein_percent=14.0,
                    starch_percent=45.0  # Very high starch
                )
            ],
            supplements=[],
            meals_per_day=2
        )
        
        intake = analyze_intake(high_starch_diet, jumper_horse.weight_kg)
        
        # Should flag both meal size and starch load
        assert len(intake.starch_load_warnings) >= 1
        assert any("Meal size" in warning for warning in intake.starch_load_warnings)


class TestCompare:
    """Test nutrient gap analysis"""
    
    def test_gap_analysis(self, jumper_horse, deficient_diet):
        """Test identification of nutritional gaps"""
        reqs = estimate_requirements(jumper_horse)
        intake = analyze_intake(deficient_diet, jumper_horse.weight_kg)
        gaps = compare(intake, reqs)
        
        # Should identify energy deficiency
        energy_gap = next(g for g in gaps if g.nutrient_name == "DE Energy")
        assert energy_gap.severity in ["deficient", "marginal"]
        assert energy_gap.delta > 0  # positive delta = deficit
        
        # Should identify protein deficiency
        protein_gap = next(g for g in gaps if g.nutrient_name == "Crude Protein")
        assert protein_gap.severity in ["deficient", "marginal"]
        
        # Should identify vitamin E deficiency (no supplements in deficient diet)
        vit_e_gap = next(g for g in gaps if g.nutrient_name == "Vitamin E")
        assert vit_e_gap.severity in ["deficient", "marginal"]


class TestRecommend:
    """Test recommendation generation"""
    
    def test_energy_deficit_recommendations(self, jumper_horse, deficient_diet):
        """Test recommendations for energy-deficient diet"""
        reqs = estimate_requirements(jumper_horse)
        intake = analyze_intake(deficient_diet, jumper_horse.weight_kg)
        recommendations = recommend(intake, reqs, jumper_horse, deficient_diet)
        
        # Should recommend addressing energy deficit first (priority 1)
        energy_rec = next((r for r in recommendations if "Energy Deficit" in r.title), None)
        assert energy_rec is not None
        assert "forage" in energy_rec.how_to_apply.lower()
        assert "oil" in energy_rec.how_to_apply.lower()
        
        # Should have discipline-specific recommendation for jumping
        # Look for the specific jumping recommendation (not energy deficit)
        jumping_specific = next((r for r in recommendations if 
                               r.discipline_tag == "jumping" and 
                               "Jumping/Eventing" in r.title), None)
        assert jumping_specific is not None
        assert ("msm" in jumping_specific.how_to_apply.lower() or 
                "joint" in jumping_specific.how_to_apply.lower() or 
                "ulcer" in jumping_specific.why.lower())
    
    def test_endurance_specific_recommendations(self, endurance_horse, basic_diet):
        """Test endurance-specific recommendations"""
        reqs = estimate_requirements(endurance_horse)
        intake = analyze_intake(basic_diet, endurance_horse.weight_kg)
        recommendations = recommend(intake, reqs, endurance_horse, basic_diet)
        
        # Should have endurance-specific fat adaptation recommendation
        endurance_recs = [r for r in recommendations if r.discipline_tag == "endurance"]
        assert len(endurance_recs) > 0
        fat_rec = endurance_recs[0]
        assert ("fat" in fat_rec.title.lower() or 
                "fat" in fat_rec.how_to_apply.lower() or
                "oil" in fat_rec.how_to_apply.lower() or
                "endurance" in fat_rec.title.lower())
    
    def test_dressage_specific_recommendations(self, dressage_horse, basic_diet):
        """Test dressage-specific recommendations"""
        reqs = estimate_requirements(dressage_horse)
        intake = analyze_intake(basic_diet, dressage_horse.weight_kg)
        recommendations = recommend(intake, reqs, dressage_horse, basic_diet)
        
        # Should have dressage-specific recommendation
        # Look for the specific dressage recommendation (not energy deficit)
        dressage_specific = next((r for r in recommendations if 
                                r.discipline_tag == "dressage" and 
                                "Dressage-Specific" in r.title), None)
        assert dressage_specific is not None
        assert ("starch" in dressage_specific.how_to_apply.lower() or 
                "amino acid" in dressage_specific.how_to_apply.lower())
    
    def test_calcium_phosphorus_ratio_fix(self, jumper_horse):
        """Test Ca:P ratio correction recommendations"""
        # Diet with poor Ca:P ratio (too much phosphorus)
        imbalanced_diet = DietInput(
            forages=[
                DietComponent(
                    name="High P Hay",
                    amount_kg=8.0,
                    dry_matter_percent=90.0,
                    de_mcal_per_kg=2.2,
                    crude_protein_percent=10.0,
                    calcium_percent=0.3,  # Low calcium
                    phosphorus_percent=0.8  # High phosphorus - bad ratio
                )
            ],
            feeds=[],
            supplements=[],
            meals_per_day=2
        )
        
        reqs = estimate_requirements(jumper_horse)
        intake = analyze_intake(imbalanced_diet, jumper_horse.weight_kg)
        recommendations = recommend(intake, reqs, jumper_horse, imbalanced_diet)
        
        # Should recommend Ca:P ratio correction
        ca_p_rec = next((r for r in recommendations if "Ca:P Ratio" in r.title), None)
        assert ca_p_rec is not None
        assert "1.5-2.0:1" in ca_p_rec.title
        assert "alfalfa" in ca_p_rec.how_to_apply.lower() or "limestone" in ca_p_rec.how_to_apply.lower()


class TestIntegration:
    """Integration tests for complete nutrition analysis workflow"""
    
    def test_complete_analysis_workflow(self, jumper_horse, basic_diet):
        """Test complete workflow from horse profile to recommendations"""
        # Full analysis pipeline
        reqs = estimate_requirements(jumper_horse)
        intake = analyze_intake(basic_diet, jumper_horse.weight_kg)
        gaps = compare(intake, reqs)
        recommendations = recommend(intake, reqs, jumper_horse, basic_diet)
        
        # Verify all components work together
        assert isinstance(reqs, DetailedRequirements)
        assert isinstance(intake, DetailedIntake)
        assert len(gaps) == 10  # Should analyze all 10 nutrients
        assert len(recommendations) > 0
        
        # Should have recommendations for a jumping horse
        jumping_recs = [r for r in recommendations if r.discipline_tag == "jumping"]
        assert len(jumping_recs) > 0
        
        # All recommendations should have required fields
        for rec in recommendations:
            assert rec.title
            assert rec.impact_estimate
            assert rec.why
            assert rec.how_to_apply
            assert rec.risk_notes
            assert rec.citations