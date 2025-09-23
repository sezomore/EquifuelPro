from sqlalchemy import (
    Boolean,
    Column,
    DateTime,
    Float,
    ForeignKey,
    Integer,
    String,
    Text,
    Enum,
)
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func

from .db import Base


class Horse(Base):
    """Horse model for tracking individual horses"""

    __tablename__ = "horses"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False, index=True)
    breed = Column(String(50))
    age_years = Column(Float)
    weight_kg = Column(Float, nullable=False)
    body_condition_score = Column(Float)  # 1-9 scale
    activity_level = Column(String(20), nullable=False)  # maintenance, light_work, etc.
    life_stage = Column(String(20), nullable=False)  # mature, growing, lactating, etc.
    sex = Column(String(10))  # mare, gelding, stallion

    # Timestamps
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

    # Relationships
    diets = relationship("Diet", back_populates="horse")


class ForageLot(Base):
    """Forage lot analysis data for precision nutrition"""
    
    __tablename__ = "forage_lots"
    
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False, index=True)
    source = Column(Enum("Lab", "Typical", "Label", name="source_type"), nullable=False, default="Typical")
    
    # Nutritional composition (all percentages on dry matter basis)
    dm_percent = Column(Float, nullable=False)  # Dry matter percentage
    de_mcal_per_kg = Column(Float, nullable=False)  # Digestible energy
    cp_percent = Column(Float, nullable=False)  # Crude protein
    nsc_percent = Column(Float)  # Non-structural carbohydrates (optional)
    ca_percent = Column(Float, nullable=False)  # Calcium
    p_percent = Column(Float, nullable=False)  # Phosphorus
    k_percent = Column(Float)  # Potassium
    na_percent = Column(Float)  # Sodium
    cl_percent = Column(Float)  # Chloride
    
    # Additional information
    notes = Column(Text)  # Lab notes, sampling info, etc.
    
    # Timestamps
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())


class RequirementProfile(Base):
    """Nutritional requirement profiles for different horse types/activities"""

    __tablename__ = "requirement_profiles"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False, unique=True)
    activity_level = Column(String(20), nullable=False)
    life_stage = Column(String(20), nullable=False)

    # Energy requirements (per kg body weight)
    de_mcal_per_kg = Column(Float, nullable=False)  # Digestible Energy
    me_mcal_per_kg = Column(Float)  # Metabolizable Energy

    # Protein requirements (per kg body weight)
    crude_protein_g_per_kg = Column(Float, nullable=False)
    lysine_g_per_kg = Column(Float)

    # Mineral requirements (per day)
    calcium_g_per_day = Column(Float)
    phosphorus_g_per_day = Column(Float)
    magnesium_g_per_day = Column(Float)
    potassium_g_per_day = Column(Float)
    sodium_g_per_day = Column(Float)
    chloride_g_per_day = Column(Float)

    # Trace minerals (per day)
    iron_mg_per_day = Column(Float)
    zinc_mg_per_day = Column(Float)
    copper_mg_per_day = Column(Float)
    manganese_mg_per_day = Column(Float)
    selenium_mg_per_day = Column(Float)

    # Vitamins (per day)
    vitamin_a_iu_per_day = Column(Float)
    vitamin_d_iu_per_day = Column(Float)
    vitamin_e_iu_per_day = Column(Float)
    thiamine_mg_per_day = Column(Float)
    riboflavin_mg_per_day = Column(Float)

    # Timestamps
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())


class LibraryForage(Base):
    """Library of forage nutritional values"""

    __tablename__ = "library_forages"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False, index=True)
    category = Column(String(50))  # hay, pasture, haylage, etc.
    description = Column(Text)

    # Nutritional composition (per kg dry matter)
    dry_matter_percent = Column(Float, nullable=False)
    de_mcal_per_kg = Column(Float)  # Digestible Energy
    crude_protein_percent = Column(Float)
    ndf_percent = Column(Float)  # Neutral Detergent Fiber
    adf_percent = Column(Float)  # Acid Detergent Fiber

    # Minerals (per kg dry matter)
    calcium_percent = Column(Float)
    phosphorus_percent = Column(Float)
    magnesium_percent = Column(Float)
    potassium_percent = Column(Float)

    # Timestamps
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

    # Relationships
    diet_forages = relationship("DietForage", back_populates="forage")


class LibraryFeed(Base):
    """Library of commercial feed nutritional values"""

    __tablename__ = "library_feeds"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False, index=True)
    manufacturer = Column(String(100))
    category = Column(String(50))  # concentrate, grain, pellet, etc.
    description = Column(Text)

    # Nutritional composition (per kg as-fed)
    dry_matter_percent = Column(Float, nullable=False)
    de_mcal_per_kg = Column(Float)  # Digestible Energy
    crude_protein_percent = Column(Float)
    crude_fat_percent = Column(Float)
    crude_fiber_percent = Column(Float)
    starch_percent = Column(Float)
    sugar_percent = Column(Float)

    # Minerals (per kg as-fed)
    calcium_percent = Column(Float)
    phosphorus_percent = Column(Float)
    magnesium_percent = Column(Float)
    potassium_percent = Column(Float)
    sodium_percent = Column(Float)

    # Vitamins (per kg as-fed)
    vitamin_a_iu_per_kg = Column(Float)
    vitamin_d_iu_per_kg = Column(Float)
    vitamin_e_iu_per_kg = Column(Float)

    # Timestamps
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

    # Relationships
    diet_feeds = relationship("DietFeed", back_populates="feed")


class LibrarySupplement(Base):
    """Library of supplement nutritional values"""

    __tablename__ = "library_supplements"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False, index=True)
    manufacturer = Column(String(100))
    category = Column(String(50))  # vitamin, mineral, oil, etc.
    form = Column(String(20))  # powder, pellet, liquid, paste
    serving_size_g = Column(Float)  # Recommended serving size in grams
    description = Column(Text)

    # Energy (per serving)
    de_mcal_per_serving = Column(Float)

    # Protein (per serving)
    crude_protein_g_per_serving = Column(Float)
    lysine_g_per_serving = Column(Float)

    # Major minerals (per serving)
    calcium_g_per_serving = Column(Float)
    phosphorus_g_per_serving = Column(Float)
    magnesium_g_per_serving = Column(Float)
    potassium_g_per_serving = Column(Float)
    sodium_g_per_serving = Column(Float)
    chloride_g_per_serving = Column(Float)

    # Trace minerals (per serving)
    iron_mg_per_serving = Column(Float)
    zinc_mg_per_serving = Column(Float)
    copper_mg_per_serving = Column(Float)
    manganese_mg_per_serving = Column(Float)
    selenium_mg_per_serving = Column(Float)

    # Vitamins (per serving)
    vitamin_a_iu_per_serving = Column(Float)
    vitamin_d_iu_per_serving = Column(Float)
    vitamin_e_iu_per_serving = Column(Float)
    thiamine_mg_per_serving = Column(Float)
    riboflavin_mg_per_serving = Column(Float)

    # Competition restrictions
    doping_flag_bool = Column(Boolean, default=False, nullable=False)  # True if substance may be restricted in competition
    doping_notes = Column(Text)  # Optional notes about competition restrictions

    # Timestamps
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

    # Relationships
    diet_supplements = relationship("DietSupplement", back_populates="supplement")


class Diet(Base):
    """Diet plan for a specific horse"""

    __tablename__ = "diets"

    id = Column(Integer, primary_key=True, index=True)
    horse_id = Column(Integer, ForeignKey("horses.id"), nullable=False)
    name = Column(String(100), nullable=False)
    description = Column(Text)
    is_active = Column(Boolean, default=True)

    # Target daily intake goals
    target_de_mcal = Column(Float)
    target_crude_protein_g = Column(Float)

    # Timestamps
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

    # Relationships
    horse = relationship("Horse", back_populates="diets")
    diet_forages = relationship(
        "DietForage", back_populates="diet", cascade="all, delete-orphan"
    )
    diet_feeds = relationship(
        "DietFeed", back_populates="diet", cascade="all, delete-orphan"
    )
    diet_supplements = relationship(
        "DietSupplement", back_populates="diet", cascade="all, delete-orphan"
    )


class DietForage(Base):
    """Forage component of a diet"""

    __tablename__ = "diet_forages"

    id = Column(Integer, primary_key=True, index=True)
    diet_id = Column(Integer, ForeignKey("diets.id"), nullable=False)
    forage_id = Column(Integer, ForeignKey("library_forages.id"), nullable=False)
    amount_kg_per_day = Column(Float, nullable=False)

    # Timestamps
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

    # Relationships
    diet = relationship("Diet", back_populates="diet_forages")
    forage = relationship("LibraryForage", back_populates="diet_forages")


class DietFeed(Base):
    """Feed component of a diet"""

    __tablename__ = "diet_feeds"

    id = Column(Integer, primary_key=True, index=True)
    diet_id = Column(Integer, ForeignKey("diets.id"), nullable=False)
    feed_id = Column(Integer, ForeignKey("library_feeds.id"), nullable=False)
    amount_kg_per_day = Column(Float, nullable=False)

    # Timestamps
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

    # Relationships
    diet = relationship("Diet", back_populates="diet_feeds")
    feed = relationship("LibraryFeed", back_populates="diet_feeds")


class DietSupplement(Base):
    """Supplement component of a diet"""

    __tablename__ = "diet_supplements"

    id = Column(Integer, primary_key=True, index=True)
    diet_id = Column(Integer, ForeignKey("diets.id"), nullable=False)
    supplement_id = Column(
        Integer, ForeignKey("library_supplements.id"), nullable=False
    )
    servings_per_day = Column(Float, nullable=False)

    # Timestamps
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

    # Relationships
    diet = relationship("Diet", back_populates="diet_supplements")
    supplement = relationship("LibrarySupplement", back_populates="diet_supplements")


class ShareToken(Base):
    """Share tokens for read-only access to diet results"""

    __tablename__ = "share_tokens"

    id = Column(Integer, primary_key=True, index=True)
    token = Column(String(64), nullable=False, unique=True, index=True)
    horse_id = Column(Integer, ForeignKey("horses.id"), nullable=False)
    
    # Timestamps
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    # Relationships
    horse = relationship("Horse")
