from pydantic import BaseModel, ConfigDict
from typing import Optional, List
from datetime import datetime


# Base schemas for SQLAlchemy models
class HorseBase(BaseModel):
    name: str
    breed: Optional[str] = None
    age_years: Optional[float] = None
    weight_kg: float
    body_condition_score: Optional[float] = None
    activity_level: str
    life_stage: str
    sex: Optional[str] = None


class HorseCreate(HorseBase):
    pass


class HorseUpdate(BaseModel):
    name: Optional[str] = None
    breed: Optional[str] = None
    age_years: Optional[float] = None
    weight_kg: Optional[float] = None
    body_condition_score: Optional[float] = None
    activity_level: Optional[str] = None
    life_stage: Optional[str] = None
    sex: Optional[str] = None


class Horse(HorseBase):
    id: int
    created_at: datetime
    updated_at: Optional[datetime] = None
    
    model_config = ConfigDict(from_attributes=True)


# Library schemas
class LibraryForageBase(BaseModel):
    name: str
    category: Optional[str] = None
    description: Optional[str] = None
    dry_matter_percent: float
    de_mcal_per_kg: Optional[float] = None
    crude_protein_percent: Optional[float] = None
    ndf_percent: Optional[float] = None
    adf_percent: Optional[float] = None
    calcium_percent: Optional[float] = None
    phosphorus_percent: Optional[float] = None
    magnesium_percent: Optional[float] = None
    potassium_percent: Optional[float] = None


class LibraryForageCreate(LibraryForageBase):
    pass


class LibraryForage(LibraryForageBase):
    id: int
    created_at: datetime
    updated_at: Optional[datetime] = None
    
    model_config = ConfigDict(from_attributes=True)


class LibraryFeedBase(BaseModel):
    name: str
    manufacturer: Optional[str] = None
    category: Optional[str] = None
    description: Optional[str] = None
    dry_matter_percent: float
    de_mcal_per_kg: Optional[float] = None
    crude_protein_percent: Optional[float] = None
    crude_fat_percent: Optional[float] = None
    crude_fiber_percent: Optional[float] = None
    starch_percent: Optional[float] = None
    sugar_percent: Optional[float] = None
    calcium_percent: Optional[float] = None
    phosphorus_percent: Optional[float] = None
    magnesium_percent: Optional[float] = None
    potassium_percent: Optional[float] = None
    sodium_percent: Optional[float] = None
    vitamin_a_iu_per_kg: Optional[float] = None
    vitamin_d_iu_per_kg: Optional[float] = None
    vitamin_e_iu_per_kg: Optional[float] = None


class LibraryFeedCreate(LibraryFeedBase):
    pass


class LibraryFeed(LibraryFeedBase):
    id: int
    created_at: datetime
    updated_at: Optional[datetime] = None
    
    model_config = ConfigDict(from_attributes=True)


class LibrarySupplementBase(BaseModel):
    name: str
    manufacturer: Optional[str] = None
    category: Optional[str] = None
    form: Optional[str] = None
    serving_size_g: Optional[float] = None
    description: Optional[str] = None
    de_mcal_per_serving: Optional[float] = None
    crude_protein_g_per_serving: Optional[float] = None
    lysine_g_per_serving: Optional[float] = None
    calcium_g_per_serving: Optional[float] = None
    phosphorus_g_per_serving: Optional[float] = None
    magnesium_g_per_serving: Optional[float] = None
    potassium_g_per_serving: Optional[float] = None
    sodium_g_per_serving: Optional[float] = None
    chloride_g_per_serving: Optional[float] = None
    iron_mg_per_serving: Optional[float] = None
    zinc_mg_per_serving: Optional[float] = None
    copper_mg_per_serving: Optional[float] = None
    manganese_mg_per_serving: Optional[float] = None
    selenium_mg_per_serving: Optional[float] = None
    vitamin_a_iu_per_serving: Optional[float] = None
    vitamin_d_iu_per_serving: Optional[float] = None
    vitamin_e_iu_per_serving: Optional[float] = None
    thiamine_mg_per_serving: Optional[float] = None
    riboflavin_mg_per_serving: Optional[float] = None


class LibrarySupplementCreate(LibrarySupplementBase):
    pass


class LibrarySupplement(LibrarySupplementBase):
    id: int
    created_at: datetime
    updated_at: Optional[datetime] = None
    
    model_config = ConfigDict(from_attributes=True)


# Diet component schemas
class DietForageBase(BaseModel):
    forage_id: int
    amount_kg_per_day: float


class DietForageCreate(DietForageBase):
    pass


class DietForage(DietForageBase):
    id: int
    forage: LibraryForage
    
    model_config = ConfigDict(from_attributes=True)


class DietFeedBase(BaseModel):
    feed_id: int
    amount_kg_per_day: float


class DietFeedCreate(DietFeedBase):
    pass


class DietFeed(DietFeedBase):
    id: int
    feed: LibraryFeed
    
    model_config = ConfigDict(from_attributes=True)


class DietSupplementBase(BaseModel):
    supplement_id: int
    servings_per_day: float


class DietSupplementCreate(DietSupplementBase):
    pass


class DietSupplement(DietSupplementBase):
    id: int
    supplement: LibrarySupplement
    
    model_config = ConfigDict(from_attributes=True)


# Diet schemas
class DietBase(BaseModel):
    name: str
    description: Optional[str] = None
    is_active: bool = True
    target_de_mcal: Optional[float] = None
    target_crude_protein_g: Optional[float] = None


class DietCreate(DietBase):
    horse_id: int
    forages: List[DietForageCreate] = []
    feeds: List[DietFeedCreate] = []
    supplements: List[DietSupplementCreate] = []


class DietUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None
    is_active: Optional[bool] = None
    target_de_mcal: Optional[float] = None
    target_crude_protein_g: Optional[float] = None


class Diet(DietBase):
    id: int
    horse_id: int
    created_at: datetime
    updated_at: Optional[datetime] = None
    diet_forages: List[DietForage] = []
    diet_feeds: List[DietFeed] = []
    diet_supplements: List[DietSupplement] = []
    
    model_config = ConfigDict(from_attributes=True)


# Requirement Profile schemas
class RequirementProfileBase(BaseModel):
    name: str
    activity_level: str
    life_stage: str
    de_mcal_per_kg: float
    me_mcal_per_kg: Optional[float] = None
    crude_protein_g_per_kg: float
    lysine_g_per_kg: Optional[float] = None
    calcium_g_per_day: Optional[float] = None
    phosphorus_g_per_day: Optional[float] = None
    magnesium_g_per_day: Optional[float] = None
    potassium_g_per_day: Optional[float] = None
    sodium_g_per_day: Optional[float] = None
    chloride_g_per_day: Optional[float] = None
    iron_mg_per_day: Optional[float] = None
    zinc_mg_per_day: Optional[float] = None
    copper_mg_per_day: Optional[float] = None
    manganese_mg_per_day: Optional[float] = None
    selenium_mg_per_day: Optional[float] = None
    vitamin_a_iu_per_day: Optional[float] = None
    vitamin_d_iu_per_day: Optional[float] = None
    vitamin_e_iu_per_day: Optional[float] = None
    thiamine_mg_per_day: Optional[float] = None
    riboflavin_mg_per_day: Optional[float] = None


class RequirementProfileCreate(RequirementProfileBase):
    pass


class RequirementProfile(RequirementProfileBase):
    id: int
    created_at: datetime
    updated_at: Optional[datetime] = None
    
    model_config = ConfigDict(from_attributes=True)


# API I/O schemas for nutrition analysis
class HorseProfile(BaseModel):
    """Complete horse profile for nutrition calculations"""
    id: int
    name: str
    weight_kg: float
    age_years: Optional[float] = None
    activity_level: str
    life_stage: str
    body_condition_score: Optional[float] = None


class DietInput(BaseModel):
    """Input for diet calculations"""
    horse_profile: HorseProfile
    forages: List[DietForageCreate] = []
    feeds: List[DietFeedCreate] = []
    supplements: List[DietSupplementCreate] = []


class Requirements(BaseModel):
    """Calculated nutritional requirements for a horse"""
    horse_id: int
    total_de_mcal: float
    total_crude_protein_g: float
    calcium_g: Optional[float] = None
    phosphorus_g: Optional[float] = None
    vitamin_e_iu: Optional[float] = None
    salt_g: Optional[float] = None


class Intake(BaseModel):
    """Calculated nutritional intake from a diet"""
    total_de_mcal: float
    total_crude_protein_g: float
    total_dry_matter_kg: float
    calcium_g: Optional[float] = None
    phosphorus_g: Optional[float] = None
    vitamin_e_iu: Optional[float] = None
    salt_g: Optional[float] = None


class GapExcess(BaseModel):
    """Gap or excess analysis between requirements and intake"""
    de_mcal_gap: float  # positive = deficit, negative = excess
    crude_protein_g_gap: float
    calcium_g_gap: Optional[float] = None
    phosphorus_g_gap: Optional[float] = None
    vitamin_e_iu_gap: Optional[float] = None
    salt_g_gap: Optional[float] = None


class Recommendation(BaseModel):
    """Nutrition recommendations"""
    horse_profile: HorseProfile
    requirements: Requirements
    current_intake: Intake
    gap_analysis: GapExcess
    recommendations: List[str]  # Text recommendations
    warnings: List[str] = []  # Safety warnings