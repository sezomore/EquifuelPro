from typing import List
from pydantic import BaseModel, Field

class MealSlot(BaseModel):
    time_24h: str = Field(..., description="Time in 24h format like '06:30'")
    label: str = Field(..., description="Meal label like 'AM', 'Lunch', 'PM'")

class Schedule(BaseModel):
    meals: List[MealSlot] = Field(default_factory=list)
    work_blocks: List[str] = Field(default_factory=list, description="Work times in 24h format like '14:00'") 
    timezone: str = Field(default="UTC")