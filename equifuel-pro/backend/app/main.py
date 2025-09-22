import logging
from datetime import datetime
from typing import Optional

from fastapi import Depends, FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import func, select
from sqlalchemy.orm import Session

# Import models to ensure they are registered with SQLAlchemy
from . import models
from .db import get_db
from .engine import (
    DietComponent,
)
from .engine import DietInput as EngineDietInput
from .engine import HorseProfile as EngineHorseProfile
from .engine import (
    analyze_intake,
    compare,
    estimate_requirements,
    recommend,
)
from .schemas import (
    AnalyzeRequest,
    AnalyzeResponse,
    EducationSnippet,
    GapExcessOutput,
    HealthResponse,
    IntakeOutput,
    LibraryFeed,
    LibraryFeedCreate,
    LibraryForage,
    LibraryForageCreate,
    LibrarySupplement,
    LibrarySupplementCreate,
    RecommendationOutput,
    RequirementsOutput,
    SearchResponse,
)

app = FastAPI(
    title="EquiFuel Pro API",
    description="API for equine sports nutrition management",
    version="0.1.0",
)

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, replace with specific origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

logger = logging.getLogger(__name__)


@app.get("/healthz", response_model=HealthResponse)
async def health_check(db: Session = Depends(get_db)):
    """Enhanced health check endpoint"""
    try:
        # Test database connection
        forage_count = db.query(models.LibraryForage).count()
        feed_count = db.query(models.LibraryFeed).count()
        supplement_count = db.query(models.LibrarySupplement).count()

        return HealthResponse(
            status="healthy",
            timestamp=datetime.now().isoformat(),
            version="1.0.0",
            database_connected=True,
            library_items_count={
                "forages": forage_count,
                "feeds": feed_count,
                "supplements": supplement_count,
            },
        )
    except Exception as e:
        logger.error(f"Health check failed: {e}")
        raise HTTPException(status_code=503, detail="Service unavailable")


@app.get("/")
async def root():
    """Root endpoint"""
    return {"message": "Welcome to EquiFuel Pro API"}


@app.post("/api/analyze", response_model=AnalyzeResponse)
async def analyze_nutrition(request: AnalyzeRequest, db: Session = Depends(get_db)):
    """Analyze horse nutrition requirements vs intake"""
    try:
        # Convert API horse profile to engine format
        engine_horse = EngineHorseProfile(
            id=1,  # Temporary ID for analysis
            name=request.horse_profile.name,
            weight_kg=request.horse_profile.weight_kg,
            age_years=request.horse_profile.age_years,
            activity_level=request.horse_profile.activity_level.value,
            life_stage=request.horse_profile.life_stage.value,
            body_condition_score=request.horse_profile.body_condition_score,
            discipline=(
                request.horse_profile.discipline.value
                if request.horse_profile.discipline
                else None
            ),
            climate=(
                request.horse_profile.climate.value
                if request.horse_profile.climate
                else None
            ),
        )

        # Get library items for diet analysis
        forage_components = []
        feed_components = []
        supplement_components = []

        # Process forages
        for forage_item in request.diet_input.forages:
            stmt = select(models.LibraryForage).where(
                models.LibraryForage.id == forage_item.forage_id
            )
            forage = db.execute(stmt).scalar_one_or_none()
            if not forage:
                raise HTTPException(
                    status_code=404,
                    detail=f"Forage with ID {forage_item.forage_id} not found",
                )

            forage_components.append(
                DietComponent(
                    name=forage.name,
                    amount_kg=forage_item.amount_kg_per_day,
                    dry_matter_percent=forage.dry_matter_percent,
                    de_mcal_per_kg=forage.de_mcal_per_kg,
                    crude_protein_percent=forage.crude_protein_percent,
                    calcium_percent=forage.calcium_percent,
                    phosphorus_percent=forage.phosphorus_percent,
                    magnesium_percent=forage.magnesium_percent,
                    potassium_percent=forage.potassium_percent,
                )
            )

        # Process feeds
        for feed_item in request.diet_input.feeds:
            stmt = select(models.LibraryFeed).where(
                models.LibraryFeed.id == feed_item.feed_id
            )
            feed = db.execute(stmt).scalar_one_or_none()
            if not feed:
                raise HTTPException(
                    status_code=404,
                    detail=f"Feed with ID {feed_item.feed_id} not found",
                )

            feed_components.append(
                DietComponent(
                    name=feed.name,
                    amount_kg=feed_item.amount_kg_per_day,
                    dry_matter_percent=feed.dry_matter_percent,
                    de_mcal_per_kg=feed.de_mcal_per_kg,
                    crude_protein_percent=feed.crude_protein_percent,
                    crude_fat_percent=feed.crude_fat_percent,
                    starch_percent=feed.starch_percent,
                    calcium_percent=feed.calcium_percent,
                    phosphorus_percent=feed.phosphorus_percent,
                    magnesium_percent=feed.magnesium_percent,
                    potassium_percent=feed.potassium_percent,
                    sodium_percent=feed.sodium_percent,
                    vitamin_a_iu_per_kg=feed.vitamin_a_iu_per_kg,
                    vitamin_d_iu_per_kg=feed.vitamin_d_iu_per_kg,
                    vitamin_e_iu_per_kg=feed.vitamin_e_iu_per_kg,
                )
            )

        # Process supplements (convert to diet component format)
        total_salt_g = 0.0
        total_oils_ml = 0.0

        for supp_item in request.diet_input.supplements:
            stmt = select(models.LibrarySupplement).where(
                models.LibrarySupplement.id == supp_item.supplement_id
            )
            supplement = db.execute(stmt).scalar_one_or_none()
            if not supplement:
                raise HTTPException(
                    status_code=404,
                    detail=f"Supplement with ID {supp_item.supplement_id} not found",
                )

            # Convert amount based on unit
            if supp_item.unit == "servings":
                servings = supp_item.amount_per_day
            elif supp_item.unit == "g" and supplement.serving_size_g:
                servings = supp_item.amount_per_day / supplement.serving_size_g
            elif supp_item.unit == "ml" and supplement.serving_size_g:
                servings = supp_item.amount_per_day / supplement.serving_size_g
            else:
                servings = supp_item.amount_per_day

            # Convert supplement to equivalent feed component for engine
            # This is a simplified approach - real supplements need more handling
            if "salt" in supplement.name.lower():
                total_salt_g += (
                    (supplement.sodium_g_per_serving or 0) * servings * 2.5
                )  # Approx salt from sodium
            elif "oil" in supplement.name.lower():
                total_oils_ml += servings * (supplement.serving_size_g or 30)

            # Create a pseudo-feed component for other supplements
            if supplement.de_mcal_per_serving or supplement.crude_protein_g_per_serving:
                supplement_components.append(
                    DietComponent(
                        name=supplement.name,
                        amount_kg=servings
                        * (supplement.serving_size_g or 30)
                        / 1000,  # Convert to kg
                        dry_matter_percent=95.0,  # Assume dry supplements
                        de_mcal_per_kg=(supplement.de_mcal_per_serving or 0)
                        / ((supplement.serving_size_g or 30) / 1000),
                        crude_protein_percent=(
                            supplement.crude_protein_g_per_serving or 0
                        )
                        / ((supplement.serving_size_g or 30) / 10),
                    )
                )

        # Create engine diet input
        engine_diet = EngineDietInput(
            forages=forage_components,
            feeds=feed_components + supplement_components,
            supplements=[],
            oils_ml_per_day=total_oils_ml,
            salt_g_per_day=total_salt_g,
        )

        # Calculate requirements, intake, and analysis
        requirements = estimate_requirements(engine_horse)
        intake = analyze_intake(engine_diet, engine_horse.weight_kg)
        gaps = compare(intake, requirements)
        recommendations = recommend(intake, requirements, engine_horse, engine_diet)

        # Add body weight warnings
        req_warnings = []
        if request.horse_profile.weight_kg < 250:
            req_warnings.append(
                "Body weight is unusually low for a mature horse - please verify weight"
            )
        if request.horse_profile.weight_kg > 800:
            req_warnings.append("Body weight is unusually high - please verify weight")

        # Convert engine outputs to API format
        return AnalyzeResponse(
            requirements=RequirementsOutput(
                de_mcal=requirements.total_de_mcal,
                crude_protein_g=requirements.total_crude_protein_g,
                calcium_g=requirements.calcium_g,
                phosphorus_g=requirements.phosphorus_g,
                warnings=req_warnings,
            ),
            intake=IntakeOutput(
                de_mcal=intake.total_de_mcal,
                crude_protein_g=intake.total_crude_protein_g,
                calcium_g=intake.calcium_g,
                phosphorus_g=intake.phosphorus_g,
                starch_g=None,  # Calculate if needed
                sugar_g=None,  # Calculate if needed
                warnings=intake.starch_load_warnings,
            ),
            gaps_excesses=[
                GapExcessOutput(
                    nutrient=gap.nutrient_name,
                    gap_g=gap.delta if gap.unit == "g" else None,
                    gap_mcal=gap.delta if gap.unit == "Mcal" else None,
                    percent_of_requirement=gap.percent_of_requirement,
                    status=gap.severity,
                )
                for gap in gaps
            ],
            recommendations=[
                RecommendationOutput(
                    priority="Critical" if "Critical" in rec.title else "High",
                    category=(
                        rec.title.split(" - ")[0] if " - " in rec.title else "General"
                    ),
                    message=rec.why,
                    specific_action=rec.impact_estimate,
                )
                for rec in recommendations
            ],
            education_snippets=[
                EducationSnippet(
                    topic="Energy Requirements",
                    content="Energy requirements are calculated using metabolic body weight (BW^0.75) and activity multipliers based on NRC 2007 guidelines.",
                    relevance=f"This {request.horse_profile.activity_level.value} horse needs {requirements.total_de_mcal:.1f} Mcal/day",
                ),
                EducationSnippet(
                    topic="Protein Quality",
                    content="Protein requirements vary by life stage and work level. Quality protein sources provide essential amino acids for muscle maintenance and development.",
                    relevance=f"Your horse needs {requirements.total_crude_protein_g:.0f}g protein daily for {request.horse_profile.life_stage.value} horses",
                ),
            ],
        )

    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Nutrition analysis failed: {e}")
        raise HTTPException(
            status_code=500, detail="Internal server error during analysis"
        )


@app.get("/api/library/forages", response_model=SearchResponse)
async def search_forages(
    search: Optional[str] = Query(
        None, description="Search term for forage name or description"
    ),
    page: int = Query(1, ge=1, description="Page number"),
    per_page: int = Query(50, ge=1, le=100, description="Items per page"),
    db: Session = Depends(get_db),
):
    """Search library forages"""
    try:
        query = select(models.LibraryForage)

        if search:
            search_term = f"%{search}%"
            query = query.where(
                models.LibraryForage.name.ilike(search_term)
                | models.LibraryForage.description.ilike(search_term)
                | models.LibraryForage.category.ilike(search_term)
            )

        # Count total items
        total_count = db.execute(
            select(func.count()).select_from(query.subquery())
        ).scalar()

        # Apply pagination
        items = (
            db.execute(query.offset((page - 1) * per_page).limit(per_page))
            .scalars()
            .all()
        )

        return SearchResponse(
            items=list(items),
            total_count=total_count or 0,
            page=page,
            per_page=per_page,
        )
    except Exception as e:
        logger.error(f"Forage search failed: {e}")
        raise HTTPException(status_code=500, detail="Search failed")


@app.get("/api/library/feeds", response_model=SearchResponse)
async def search_feeds(
    search: Optional[str] = Query(
        None, description="Search term for feed name or description"
    ),
    page: int = Query(1, ge=1, description="Page number"),
    per_page: int = Query(50, ge=1, le=100, description="Items per page"),
    db: Session = Depends(get_db),
):
    """Search library feeds"""
    try:
        query = select(models.LibraryFeed)

        if search:
            search_term = f"%{search}%"
            query = query.where(
                models.LibraryFeed.name.ilike(search_term)
                | models.LibraryFeed.description.ilike(search_term)
                | models.LibraryFeed.category.ilike(search_term)
                | models.LibraryFeed.manufacturer.ilike(search_term)
            )

        # Count total items
        total_count = db.execute(
            select(func.count()).select_from(query.subquery())
        ).scalar()

        # Apply pagination
        items = (
            db.execute(query.offset((page - 1) * per_page).limit(per_page))
            .scalars()
            .all()
        )

        return SearchResponse(
            items=list(items),
            total_count=total_count or 0,
            page=page,
            per_page=per_page,
        )
    except Exception as e:
        logger.error(f"Feed search failed: {e}")
        raise HTTPException(status_code=500, detail="Search failed")


@app.get("/api/library/supplements", response_model=SearchResponse)
async def search_supplements(
    search: Optional[str] = Query(
        None, description="Search term for supplement name or description"
    ),
    page: int = Query(1, ge=1, description="Page number"),
    per_page: int = Query(50, ge=1, le=100, description="Items per page"),
    db: Session = Depends(get_db),
):
    """Search library supplements"""
    try:
        query = select(models.LibrarySupplement)

        if search:
            search_term = f"%{search}%"
            query = query.where(
                models.LibrarySupplement.name.ilike(search_term)
                | models.LibrarySupplement.description.ilike(search_term)
                | models.LibrarySupplement.category.ilike(search_term)
                | models.LibrarySupplement.manufacturer.ilike(search_term)
            )

        # Count total items
        total_count = db.execute(
            select(func.count()).select_from(query.subquery())
        ).scalar()

        # Apply pagination
        items = (
            db.execute(query.offset((page - 1) * per_page).limit(per_page))
            .scalars()
            .all()
        )

        return SearchResponse(
            items=list(items),
            total_count=total_count or 0,
            page=page,
            per_page=per_page,
        )
    except Exception as e:
        logger.error(f"Supplement search failed: {e}")
        raise HTTPException(status_code=500, detail="Search failed")


@app.post("/api/library/forages", response_model=LibraryForage)
async def add_custom_forage(
    forage_data: LibraryForageCreate, db: Session = Depends(get_db)
):
    """Add custom forage to library"""
    try:
        # Check if forage with same name already exists
        existing = db.execute(
            select(models.LibraryForage).where(
                models.LibraryForage.name == forage_data.name
            )
        ).scalar_one_or_none()

        if existing:
            raise HTTPException(
                status_code=409, detail="Forage with this name already exists"
            )

        db_forage = models.LibraryForage(**forage_data.model_dump())
        db.add(db_forage)
        db.commit()
        db.refresh(db_forage)

        return db_forage
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Failed to add custom forage: {e}")
        db.rollback()
        raise HTTPException(status_code=500, detail="Failed to add forage")


@app.post("/api/library/feeds", response_model=LibraryFeed)
async def add_custom_feed(feed_data: LibraryFeedCreate, db: Session = Depends(get_db)):
    """Add custom feed to library"""
    try:
        # Check if feed with same name already exists
        existing = db.execute(
            select(models.LibraryFeed).where(models.LibraryFeed.name == feed_data.name)
        ).scalar_one_or_none()

        if existing:
            raise HTTPException(
                status_code=409, detail="Feed with this name already exists"
            )

        db_feed = models.LibraryFeed(**feed_data.model_dump())
        db.add(db_feed)
        db.commit()
        db.refresh(db_feed)

        return db_feed
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Failed to add custom feed: {e}")
        db.rollback()
        raise HTTPException(status_code=500, detail="Failed to add feed")


@app.post("/api/library/supplements", response_model=LibrarySupplement)
async def add_custom_supplement(
    supplement_data: LibrarySupplementCreate, db: Session = Depends(get_db)
):
    """Add custom supplement to library"""
    try:
        # Check if supplement with same name already exists
        existing = db.execute(
            select(models.LibrarySupplement).where(
                models.LibrarySupplement.name == supplement_data.name
            )
        ).scalar_one_or_none()

        if existing:
            raise HTTPException(
                status_code=409, detail="Supplement with this name already exists"
            )

        db_supplement = models.LibrarySupplement(**supplement_data.model_dump())
        db.add(db_supplement)
        db.commit()
        db.refresh(db_supplement)

        return db_supplement
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Failed to add custom supplement: {e}")
        db.rollback()
        raise HTTPException(status_code=500, detail="Failed to add supplement")


if __name__ == "__main__":
    import uvicorn

    uvicorn.run(app, host="0.0.0.0", port=8000)
