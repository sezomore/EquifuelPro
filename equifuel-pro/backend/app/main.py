from fastapi import Depends, FastAPI
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from .db import get_db
from .schemas import AnalyzeRequest, AnalyzeResponse, HorseProfile, DietInput, Recommendation
from .engine import estimate_requirements, analyze_intake, compare, recommend, check_timing

app = FastAPI(title="EquiFuel Pro API", version="0.1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], allow_credentials=True,
    allow_methods=["*"], allow_headers=["*"]
)

@app.get("/api/healthz")
def healthz():
    return {"status": "ok"}

@app.post("/api/analyze", response_model=AnalyzeResponse)
def analyze_nutrition(request: AnalyzeRequest, db: Session = Depends(get_db)):
    horse: HorseProfile = request.horse_profile
    diet: DietInput = request.diet

    reqs = estimate_requirements(horse)
    intake = analyze_intake(diet, horse.weight_kg)
    gaps = compare(intake, reqs)
    recs = recommend(intake, reqs, horse, diet, request.schedule)
    
    # Check feeding schedule timing if provided
    timing_warnings = check_timing(diet, request.schedule, horse.weight_kg)
    for warning in timing_warnings:
        recs.append(Recommendation(
            title="Adjust meal timing before work",
            impact_estimate={},
            why=warning,
            how_to_apply="Schedule grain meals >4 hours before intense work, or split into smaller portions.",
            risk_notes="Grain feeding <4h pre-exercise increases digestive upset and colic risk."
        ))

    education = [
        "Forage first; add fat for safe extra calories.",
        "Salt daily; electrolytes around hard work.",
        "Avoid big grain meals within 4 hours of intense exercise."
    ]
    return AnalyzeResponse(
        requirements=reqs, intake=intake,
        gaps_excesses=gaps, recommendations=recs,
        education_snippets=education
    )