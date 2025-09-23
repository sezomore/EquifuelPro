from typing import List, Optional, Literal, Dict, Any
from pydantic import BaseModel, Field
from datetime import datetime
from .schemas_schedule import Schedule

Workload = Literal["maintenance", "light", "moderate", "heavy", "very_heavy"]
Discipline = Literal["jumping", "dressage", "eventing", "endurance", "racing", "general"]

class HorseProfile(BaseModel):
    name: str
    weight_kg: float
    age_years: int
    discipline: Discipline = "general"
    workload_level: Workload = "moderate"
    climate: Literal["hot", "temperate", "cold"] = "temperate"

class ForageItem(BaseModel):
    name: str
    type: str = "grass"
    dm_percent: float = 90.0
    amount_kg_asfed_per_day: float
    de_mcal_per_kg: Optional[float] = None
    crude_protein_percent: Optional[float] = None
    calcium_percent: Optional[float] = None
    phosphorus_percent: Optional[float] = None
    starch_percent: Optional[float] = None
    analysis_json: Optional[Dict[str, Any]] = Field(default_factory=dict)

class FeedItem(ForageItem):
    pass

class SupplementItem(BaseModel):
    supplement_id: int
    name: Optional[str] = None  # For display purposes
    form: str = "powder"
    amount_per_day: float  # g or ml
    unit: Literal["servings", "g", "ml"] = "servings"
    actives_json: Dict[str, Any] = Field(default_factory=dict)

class DietInput(BaseModel):
    forages: List[ForageItem] = []
    feeds: List[FeedItem] = []
    supplements: List[SupplementItem] = []

class RequirementOverrides(BaseModel):
    sweat_mult: Optional[float] = None
    vit_e_iu: Optional[int] = None

class AnalyzeRequest(BaseModel):
    horse_profile: HorseProfile
    diet: DietInput
    schedule: Optional[Schedule] = None
    overrides: Optional[RequirementOverrides] = None

class Requirements(BaseModel):
    de_mcal_per_day: float
    cp_g_per_day: float
    lysine_g_per_day: float
    ca_g_per_day: float
    p_g_per_day: float
    na_g_per_day: float
    k_g_per_day: float
    cl_g_per_day: float
    vit_e_iu_per_day: float

class Intake(BaseModel):
    de_mcal_per_day: float
    cp_g_per_day: float
    lysine_g_per_day: float
    ca_g_per_day: float
    p_g_per_day: float
    na_g_per_day: float
    k_g_per_day: float
    cl_g_per_day: float
    vit_e_iu_per_day: float
    se_mg_per_day: float = 0.0
    vit_a_iu_per_day: float = 0.0
    starch_warnings: List[str] = []
    flagged_supplements: List[str] = []  # Names of supplements with doping_flag_bool=True

class GapExcess(BaseModel):
    nutrient: str
    status: Literal["deficit", "excess", "ok"]
    delta: float

class Recommendation(BaseModel):
    title: str
    impact_estimate: Dict[str, float] = {}
    why: str
    how_to_apply: str
    risk_notes: Optional[str] = None
    discipline_tag: Optional[str] = None
    citations: Optional[str] = None

class AnalyzeResponse(BaseModel):
    requirements: Requirements
    intake: Intake
    gaps_excesses: List[GapExcess]
    recommendations: List[Recommendation]
    education_snippets: List[str] = []

class WhatIfTweaks(BaseModel):
    oil_ml: Optional[float] = None
    alfalfa_kg: Optional[float] = None

class WhatIfRequest(BaseModel):
    horse_profile: HorseProfile
    diet: DietInput
    tweaks: WhatIfTweaks

class WhatIfResponse(BaseModel):
    intake: Intake
    requirements: Requirements
    gaps_excesses: List[GapExcess]

class PlanPDFRequest(BaseModel):
    analyze_response: AnalyzeResponse
    horse_profile: HorseProfile
    diet_input: DietInput

# Forage Lot schemas
class ForageLotBase(BaseModel):
    name: str
    source: Literal["Lab", "Typical", "Label"] = "Typical"
    dm_percent: float
    de_mcal_per_kg: float
    cp_percent: float
    nsc_percent: Optional[float] = None
    ca_percent: float
    p_percent: float
    k_percent: Optional[float] = None
    na_percent: Optional[float] = None
    cl_percent: Optional[float] = None
    notes: Optional[str] = None

class ForageLotCreate(ForageLotBase):
    pass

class ForageLotResponse(ForageLotBase):
    id: int
    created_at: datetime
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True
        json_encoders = {
            datetime: lambda v: v.isoformat() if v else None
        }

# Library Supplement schemas
class LibrarySupplementBase(BaseModel):
    name: str
    manufacturer: Optional[str] = None
    category: Optional[str] = None
    form: Optional[str] = None
    serving_size_g: Optional[float] = None
    description: Optional[str] = None
    doping_flag_bool: bool = False
    doping_notes: Optional[str] = None

class LibrarySupplementCreate(LibrarySupplementBase):
    pass

class LibrarySupplementResponse(LibrarySupplementBase):
    id: int
    created_at: datetime
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True
        json_encoders = {
            datetime: lambda v: v.isoformat() if v else None
        }


# Feed sheet schemas
class FeedSheetItem(BaseModel):
    meal: Literal["AM", "Lunch", "PM"]
    item_type: Literal["forage", "feed", "supplement"]
    name: str
    amount_grams: Optional[float] = None
    amount_ml: Optional[float] = None
    scoops: Optional[str] = None  # e.g., "2.5 cups" or "1 scoop"
    notes: Optional[str] = None

class FeedSheetResponse(BaseModel):
    horse_name: str
    created_date: str
    items: List[FeedSheetItem]
    scoop_constants: Dict[str, str]

# Share token schemas
class ShareTokenCreate(BaseModel):
    horse_id: int

class ShareTokenResponse(BaseModel):
    token: str
    share_url: str

class ShareResponse(BaseModel):
    horse_profile: HorseProfile
    analysis_result: AnalyzeResponse
    created_at: datetime