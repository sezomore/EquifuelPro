"""
Equine nutrition constants and defaults
"""

# Dry Matter Percentages
DM_PERCENTAGES = {
    "hay": 90.0,          # Hay dry matter %
    "pasture": 25.0,      # Fresh pasture dry matter %
    "concentrate": 90.0,   # Concentrate/grain dry matter %
    "oil": 100.0          # Oil dry matter %
}

# Oil Constants
OIL_ENERGY_DENSITY = 8.8  # Mcal/kg
OIL_DENSITY = 0.92        # 1 ml = 0.92 g

# Protein Constants
LYSINE_CP_RATIO = 4.3     # Lysine ≈ 4.3% of crude protein

# Feeding Safety Limits
SAFE_GRAIN_MEAL_PERCENT_BW = 0.5  # ≤0.5% body weight as-fed
STARCH_LIMIT_G_PER_KG_BW = 2.0    # starch/meal preferred <2 g/kg body weight

# Salt Requirements (grams NaCl per day)
SALT_REQUIREMENTS = {
    "maintenance_min": 28,  # 1 oz/day minimum
    "maintenance_max": 56,  # 2 oz/day maximum
    "heavy_work_min": 56,   # 2 oz/day minimum for heavy work/hot weather
    "heavy_work_max": 112   # 4 oz/day maximum for heavy work/hot weather
}

# Vitamin E Targets (IU per day)
VITAMIN_E_TARGETS = {
    "maintenance_min": 500,
    "maintenance_max": 800,
    "heavy_work_min": 1000,
    "heavy_work_max": 2000,
    "heavy_work_default": 1200  # Default for heavy work
}

# Activity Levels
ACTIVITY_LEVELS = [
    "maintenance",
    "light_work",
    "moderate_work", 
    "heavy_work",
    "very_heavy_work"
]

# Life Stages
LIFE_STAGES = [
    "mature",
    "growing",
    "lactating",
    "pregnant_early",
    "pregnant_late",
    "senior"
]

# Feed Categories
FEED_CATEGORIES = [
    "forage",
    "concentrate",
    "supplement",
    "oil",
    "other"
]

# Common Units
WEIGHT_UNITS = ["kg", "lbs"]
VOLUME_UNITS = ["ml", "fl_oz", "cups"]
MASS_UNITS = ["g", "oz", "lbs", "kg"]

# Conversion Factors
CONVERSIONS = {
    "kg_to_lbs": 2.20462,
    "lbs_to_kg": 0.453592,
    "oz_to_g": 28.3495,
    "g_to_oz": 0.035274
}