from fastapi import Depends, FastAPI, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from .db import get_db
from .schemas import (
    AnalyzeRequest, AnalyzeResponse, WhatIfRequest, WhatIfResponse, 
    HorseProfile, DietInput, Recommendation, SupplementItem, ForageItem,
    ForageLotCreate, ForageLotResponse
)
from .engine import estimate_requirements, analyze_intake, compare, recommend, check_timing
from .safety import ul_warnings
from .forage_lots import create_forage_lot, get_forage_lots, get_forage_lot, update_forage_lot
import csv
import io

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
    intake = analyze_intake(diet, horse.weight_kg, db)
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
    
    # Check for Upper Limit violations and add safety recommendations
    ul_violations = ul_warnings(intake, horse)
    for violation in ul_violations:
        safety_rec = Recommendation(
            title="⚠️ Over safe upper limit",
            impact_estimate={},
            why=violation,
            how_to_apply="Review and reduce overlapping vitamin/mineral products. Consult veterinarian.",
            risk_notes="Reduce overlapping vit/min products",
            discipline_tag=None,
            citations="NRC toxicity guidelines; veterinary toxicology"
        )
        recs.insert(0, safety_rec)  # Insert at beginning for visibility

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

@app.post("/api/whatif", response_model=WhatIfResponse)
def whatif_analysis(request: WhatIfRequest, db: Session = Depends(get_db)):
    from copy import deepcopy
    
    horse: HorseProfile = request.horse_profile
    diet: DietInput = deepcopy(request.diet)  # Clone the diet
    tweaks = request.tweaks
    
    # Add temporary oil as a pseudo-feed if specified
    if tweaks.oil_ml is not None and tweaks.oil_ml > 0:
        # Convert oil ml to kg: 1ml oil ≈ 0.00092 kg
        # Oil provides ~9.0 Mcal DE/kg, minimal protein/lysine
        oil_kg = tweaks.oil_ml * 0.00092
        oil_feed = ForageItem(
            name="Oil (temp)",
            type="fat",
            dm_percent=99.0,
            amount_kg_asfed_per_day=oil_kg,
            de_mcal_per_kg=9.0,
            crude_protein_percent=0.0,
            calcium_percent=0.0,
            phosphorus_percent=0.0,
            starch_percent=0.0
        )
        diet.forages.append(oil_feed)
    
    # Add temporary alfalfa forage if specified
    if tweaks.alfalfa_kg is not None and tweaks.alfalfa_kg > 0:
        alfalfa_forage = ForageItem(
            name="Alfalfa (temp)",
            type="legume",
            dm_percent=90.0,
            amount_kg_asfed_per_day=tweaks.alfalfa_kg,
            de_mcal_per_kg=2.24,
            crude_protein_percent=18.0,
            calcium_percent=1.3,
            phosphorus_percent=0.22,
            starch_percent=0.0
        )
        diet.forages.append(alfalfa_forage)
    
    # Analyze the modified diet
    reqs = estimate_requirements(horse)
    intake = analyze_intake(diet, horse.weight_kg)
    gaps = compare(intake, reqs)
    
    return WhatIfResponse(
        intake=intake,
        requirements=reqs,
        gaps_excesses=gaps
    )

# Forage Lot endpoints
@app.post("/api/forage-lots", response_model=ForageLotResponse)
def create_or_update_forage_lot(forage_lot: ForageLotCreate, db: Session = Depends(get_db)):
    """Create or update a forage lot analysis"""
    return create_forage_lot(db, forage_lot)

@app.get("/api/forage-lots", response_model=List[ForageLotResponse])
def list_forage_lots(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    """List all forage lots"""
    return get_forage_lots(db, skip, limit)

@app.get("/api/forage-lots/{lot_id}", response_model=ForageLotResponse)
def get_forage_lot_by_id(lot_id: int, db: Session = Depends(get_db)):
    """Get a specific forage lot"""
    lot = get_forage_lot(db, lot_id)
    if not lot:
        raise HTTPException(status_code=404, detail="Forage lot not found")
    return lot

@app.put("/api/forage-lots/{lot_id}", response_model=ForageLotResponse)
def update_forage_lot_by_id(lot_id: int, forage_lot: ForageLotCreate, db: Session = Depends(get_db)):
    """Update a forage lot"""
    updated_lot = update_forage_lot(db, lot_id, forage_lot)
    if not updated_lot:
        raise HTTPException(status_code=404, detail="Forage lot not found")
    return updated_lot

@app.post("/api/forage-lots/import-csv")
async def import_forage_lots_csv(file: UploadFile, db: Session = Depends(get_db)):
    """Import forage lots from CSV file"""
    from fastapi import UploadFile
    
    if not file.filename.endswith('.csv'):
        raise HTTPException(status_code=400, detail="File must be a CSV")
    
    content = await file.read()
    csv_content = content.decode('utf-8')
    
    # Parse CSV
    reader = csv.DictReader(io.StringIO(csv_content))
    created_lots = []
    errors = []
    
    for row_num, row in enumerate(reader, start=2):  # Start at 2 to account for header
        try:
            # Map CSV headers to schema fields
            lot_data = {
                "name": row.get("name", "").strip(),
                "dm_percent": float(row.get("dm", 0)),
                "de_mcal_per_kg": float(row.get("DE", 0)),
                "cp_percent": float(row.get("CP", 0)),
                "ca_percent": float(row.get("Ca", 0)),
                "p_percent": float(row.get("P", 0)),
                "source": row.get("source", "Lab").strip()
            }
            
            # Optional fields
            if row.get("NSC"):
                lot_data["nsc_percent"] = float(row["NSC"])
            if row.get("K"):
                lot_data["k_percent"] = float(row["K"])
            if row.get("Na"):
                lot_data["na_percent"] = float(row["Na"])
            if row.get("Cl"):
                lot_data["cl_percent"] = float(row["Cl"])
            
            # Validate required fields
            if not lot_data["name"]:
                errors.append(f"Row {row_num}: Name is required")
                continue
                
            forage_lot = ForageLotCreate(**lot_data)
            created_lot = create_forage_lot(db, forage_lot)
            created_lots.append(created_lot)
            
        except (ValueError, TypeError) as e:
            errors.append(f"Row {row_num}: {str(e)}")
        except Exception as e:
            errors.append(f"Row {row_num}: Unexpected error - {str(e)}")
    
    return {
        "imported_count": len(created_lots),
        "created_lots": [lot.id for lot in created_lots],
        "errors": errors
    }