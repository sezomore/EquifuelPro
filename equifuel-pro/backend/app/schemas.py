from datetime import datetime
from enum import Enum
from typing import Dict, List, Optional, Union

from pydantic import BaseModel, ConfigDict, Field, field_validator, model_validator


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


# API-specific schemas with validation
class ActivityLevel(str, Enum):
    """Activity level options for horses"""

    maintenance = "maintenance"
    light_work = "light_work"
    moderate_work = "moderate_work"
    heavy_work = "heavy_work"
    intense_work = "intense_work"


class LifeStage(str, Enum):
    """Life stage options for horses"""

    mature = "mature"
    growing = "growing"
    lactating = "lactating"
    senior = "senior"


class Sex(str, Enum):
    """Sex options for horses"""

    mare = "mare"
    gelding = "gelding"
    stallion = "stallion"


class Discipline(str, Enum):
    """Sport discipline options"""

    jumping = "jumping"
    dressage = "dressage"
    endurance = "endurance"
    racing = "racing"
    general = "general"


class Climate(str, Enum):
    """Climate conditions"""

    temperate = "temperate"
    hot = "hot"
    cold = "cold"


class HorseProfileAPI(BaseModel):
    """Horse profile for API nutrition analysis with validation"""

    name: str = Field(..., min_length=1, max_length=100, description="Horse name")
    breed: Optional[str] = Field(None, max_length=50, description="Horse breed")
    age_years: float = Field(..., gt=0, le=40, description="Age in years")
    weight_kg: float = Field(..., gt=0, description="Body weight in kilograms")
    body_condition_score: Optional[float] = Field(
        None, ge=1, le=9, description="Body condition score (1-9 scale)"
    )
    activity_level: ActivityLevel = Field(..., description="Current activity level")
    life_stage: LifeStage = Field(..., description="Life stage")
    sex: Sex = Field(..., description="Sex")
    discipline: Optional[Discipline] = Field(
        None, description="Primary sport discipline"
    )
    climate: Optional[Climate] = Field(None, description="Climate conditions")

    @field_validator("weight_kg")
    def validate_weight(cls, v):
        """Validate body weight with warnings for extreme values"""
        if v < 0:
            raise ValueError("Body weight must be positive")
        return v


class ForageItemAPI(BaseModel):
    """Forage item in diet with validation"""

    forage_id: int = Field(..., gt=0, description="Library forage ID")
    amount_kg_per_day: float = Field(..., gt=0, description="Amount in kg per day")


class FeedItemAPI(BaseModel):
    """Feed item in diet with validation"""

    feed_id: int = Field(..., gt=0, description="Library feed ID")
    amount_kg_per_day: float = Field(..., gt=0, description="Amount in kg per day")


class SupplementItemAPI(BaseModel):
    """Supplement item in diet with validation"""

    supplement_id: int = Field(..., gt=0, description="Library supplement ID")
    amount_per_day: float = Field(..., gt=0, description="Amount per day")
    unit: str = Field(
        ..., pattern="^(servings|g|ml)$", description="Unit of measurement"
    )


class DietInputAPI(BaseModel):
    """Diet composition for API analysis with validation"""

    forages: List[ForageItemAPI] = Field(
        default_factory=list, description="Forage components"
    )
    feeds: List[FeedItemAPI] = Field(
        default_factory=list, description="Feed components"
    )
    supplements: List[SupplementItemAPI] = Field(
        default_factory=list, description="Supplement components"
    )

    @model_validator(mode="after")
    def validate_diet_not_empty(self):
        """Ensure diet has at least one component"""
        if not self.forages and not self.feeds and not self.supplements:
            raise ValueError(
                "Diet must contain at least one forage, feed, or supplement"
            )

        return self


class AnalyzeRequest(BaseModel):
    """Complete analyze request"""

    horse_profile: HorseProfileAPI = Field(..., description="Horse profile")
    diet_input: DietInputAPI = Field(..., description="Diet composition")


class RequirementsOutput(BaseModel):
    """Nutritional requirements output"""

    de_mcal: float = Field(..., description="Digestible energy requirement in Mcal/day")
    crude_protein_g: float = Field(
        ..., description="Crude protein requirement in g/day"
    )
    calcium_g: Optional[float] = Field(None, description="Calcium requirement in g/day")
    phosphorus_g: Optional[float] = Field(
        None, description="Phosphorus requirement in g/day"
    )
    warnings: List[str] = Field(
        default_factory=list, description="Requirement warnings"
    )


class IntakeOutput(BaseModel):
    """Nutritional intake output"""

    de_mcal: float = Field(..., description="Digestible energy intake in Mcal/day")
    crude_protein_g: float = Field(..., description="Crude protein intake in g/day")
    calcium_g: Optional[float] = Field(None, description="Calcium intake in g/day")
    phosphorus_g: Optional[float] = Field(
        None, description="Phosphorus intake in g/day"
    )
    starch_g: Optional[float] = Field(None, description="Starch intake in g/day")
    sugar_g: Optional[float] = Field(None, description="Sugar intake in g/day")
    warnings: List[str] = Field(default_factory=list, description="Intake warnings")


class GapExcessOutput(BaseModel):
    """Gap or excess for a nutrient"""

    nutrient: str = Field(..., description="Nutrient name")
    gap_g: Optional[float] = Field(
        None, description="Gap in g/day (positive = deficit)"
    )
    gap_mcal: Optional[float] = Field(
        None, description="Gap in Mcal/day (positive = deficit)"
    )
    percent_of_requirement: float = Field(
        ..., description="Intake as percentage of requirement"
    )
    status: str = Field(..., description="Status: adequate, deficit, excess")


class RecommendationOutput(BaseModel):
    """Nutrition recommendation"""

    priority: str = Field(
        ..., pattern="^(Critical|High|Medium|Low)$", description="Priority level"
    )
    category: str = Field(..., description="Recommendation category")
    message: str = Field(..., description="Recommendation message")
    specific_action: Optional[str] = Field(None, description="Specific action to take")


class EducationSnippet(BaseModel):
    """Educational information snippet"""

    topic: str = Field(..., description="Educational topic")
    content: str = Field(..., description="Educational content")
    relevance: str = Field(..., description="Why this is relevant to the horse")


class AnalyzeResponse(BaseModel):
    """Complete nutrition analysis response"""

    requirements: RequirementsOutput = Field(
        ..., description="Nutritional requirements"
    )
    intake: IntakeOutput = Field(..., description="Current nutritional intake")
    gaps_excesses: List[GapExcessOutput] = Field(
        ..., description="Nutritional gaps and excesses"
    )
    recommendations: List[RecommendationOutput] = Field(
        ..., description="Nutrition recommendations"
    )
    education_snippets: List[EducationSnippet] = Field(
        ..., description="Educational information"
    )


class SearchResponse(BaseModel):
    """Search response for library items"""

    items: Union[List[LibraryForage], List[LibraryFeed], List[LibrarySupplement]]
    total_count: int = Field(..., description="Total number of matching items")
    page: int = Field(default=1, description="Current page number")
    per_page: int = Field(default=50, description="Items per page")


class HealthResponse(BaseModel):
    """Health check response"""

    status: str = Field(..., description="Service status")
    timestamp: str = Field(..., description="Current timestamp")
    version: str = Field(default="1.0.0", description="API version")
    database_connected: bool = Field(..., description="Database connection status")
    library_items_count: Dict[str, int] = Field(
        ..., description="Count of library items by type"
    )
