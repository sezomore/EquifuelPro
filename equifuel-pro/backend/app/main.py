from fastapi import Depends, FastAPI, HTTPException, UploadFile
from fastapi.responses import HTMLResponse
from typing import List
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from .db import get_db
from .schemas import (
    AnalyzeRequest, AnalyzeResponse, WhatIfRequest, WhatIfResponse, 
    HorseProfile, DietInput, Recommendation, SupplementItem, ForageItem,
    ForageLotCreate, ForageLotResponse, PlanPDFRequest, LibrarySupplementResponse,
    FeedSheetResponse, FeedSheetItem, ShareTokenCreate, ShareTokenResponse, ShareResponse
)
from .engine import estimate_requirements, analyze_intake, compare, recommend, check_timing
from .safety import ul_warnings
from .forage_lots import create_forage_lot, get_forage_lots, get_forage_lot, update_forage_lot
from .requirements import get_discipline_presets
import csv
import io
import html
import secrets
from datetime import datetime

app = FastAPI(title="EquiFuel Pro API", version="0.1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], allow_credentials=True,
    allow_methods=["*"], allow_headers=["*"]
)

@app.get("/api/healthz")
def healthz():
    return {"status": "ok"}

@app.get("/api/requirements/presets")
def discipline_presets():
    """Get discipline and workload multipliers used by the engine"""
    return get_discipline_presets()

@app.post("/api/analyze", response_model=AnalyzeResponse)
def analyze_nutrition(request: AnalyzeRequest, db: Session = Depends(get_db)):
    horse: HorseProfile = request.horse_profile
    diet: DietInput = request.diet

    reqs = estimate_requirements(horse, request.overrides)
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

    # Check for competition-restricted supplements
    if intake.flagged_supplements and horse.discipline != "general":
        flagged_list = ", ".join(intake.flagged_supplements)
        competition_rec = Recommendation(
            title="Competition Risk",
            impact_estimate={},
            why=f"The following supplements may be restricted in competition: {flagged_list}",
            how_to_apply="Check FEI/USEF rules; remove before competition",
            risk_notes="Check FEI/USEF rules; remove before competition",
            discipline_tag=horse.discipline,
            citations=None
        )
        recs.insert(0, competition_rec)  # Insert at beginning for visibility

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

# Library endpoints
@app.get("/api/library/supplements")
def get_library_supplements(
    search: str = None,
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db)
):
    """Get library supplements with optional search filter"""
    from .models import LibrarySupplement
    
    query = db.query(LibrarySupplement).order_by(LibrarySupplement.id.asc())
    
    if search:
        query = query.filter(LibrarySupplement.name.ilike(f"%{search}%"))
    
    total_count = query.count()
    items = query.offset(skip).limit(limit).all()
    
    # Convert to dict to ensure all fields are serialized properly
    items_data = []
    for item in items:
        item_dict = {
            "id": item.id,
            "name": item.name,
            "manufacturer": item.manufacturer,
            "category": item.category,
            "form": item.form,
            "serving_size_g": item.serving_size_g,
            "description": item.description,
            "doping_flag_bool": item.doping_flag_bool,
            "doping_notes": item.doping_notes,
            "created_at": item.created_at,
            "updated_at": item.updated_at
        }
        items_data.append(item_dict)
    
    return {
        "items": items_data,
        "total_count": total_count,
        "skip": skip,
        "limit": limit
    }

@app.get("/api/library/forages")
def get_library_forages(
    search: str = None,
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db)
):
    """Get library forages with optional search filter"""
    from .models import LibraryForage
    
    query = db.query(LibraryForage)
    
    if search:
        query = query.filter(LibraryForage.name.ilike(f"%{search}%"))
    
    total_count = query.count()
    items = query.offset(skip).limit(limit).all()
    
    return {
        "items": items,
        "total_count": total_count,
        "skip": skip,
        "limit": limit
    }

@app.get("/api/library/feeds")
def get_library_feeds(
    search: str = None,
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db)
):
    """Get library feeds with optional search filter"""
    from .models import LibraryFeed
    
    query = db.query(LibraryFeed)
    
    if search:
        query = query.filter(LibraryFeed.name.ilike(f"%{search}%"))
    
    total_count = query.count()
    items = query.offset(skip).limit(limit).all()
    
    return {
        "items": items,
        "total_count": total_count,
        "skip": skip,
        "limit": limit
    }

# CSV import temporarily disabled - requires python-multipart package

def format_nutrient_table(intake, requirements):
    """Format intake vs requirements as HTML table with proper escaping"""
    nutrients = [
        ("DE (Mcal/day)", intake.de_mcal_per_day, requirements.de_mcal_per_day, 1),
        ("Crude Protein (g/day)", intake.cp_g_per_day, requirements.cp_g_per_day, 0),
        ("Lysine (g/day)", intake.lysine_g_per_day, requirements.lysine_g_per_day, 1),
        ("Sodium (g/day)", intake.na_g_per_day, requirements.na_g_per_day, 1),
        ("Potassium (g/day)", intake.k_g_per_day, requirements.k_g_per_day, 1),
        ("Chloride (g/day)", intake.cl_g_per_day, requirements.cl_g_per_day, 1),
        ("Calcium (g/day)", intake.ca_g_per_day, requirements.ca_g_per_day, 1),
        ("Phosphorus (g/day)", intake.p_g_per_day, requirements.p_g_per_day, 1),
        ("Vitamin E (IU/day)", intake.vit_e_iu_per_day, requirements.vit_e_iu_per_day, 0),
    ]
    
    table_html = """
    <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
        <thead>
            <tr style="background-color: #f8f9fa;">
                <th style="border: 1px solid #ddd; padding: 12px; text-align: left;">Nutrient</th>
                <th style="border: 1px solid #ddd; padding: 12px; text-align: center;">Current Intake</th>
                <th style="border: 1px solid #ddd; padding: 12px; text-align: center;">Requirement</th>
                <th style="border: 1px solid #ddd; padding: 12px; text-align: center;">Status</th>
            </tr>
        </thead>
        <tbody>
    """
    
    for nutrient, intake_val, req_val, decimals in nutrients:
        # Format values safely
        intake_str = f"{intake_val:.{decimals}f}"
        req_str = f"{req_val:.{decimals}f}"
        
        # Calculate status safely
        if intake_val >= req_val * 0.9:
            status = "✓ Met"
            status_color = "#28a745"
        elif intake_val >= req_val * 0.7:
            status = "⚠ Low"
            status_color = "#ffc107"
        else:
            status = "✗ Deficit"
            status_color = "#dc3545"
        
        # Escape all content
        nutrient_safe = html.escape(nutrient)
        intake_safe = html.escape(intake_str)
        req_safe = html.escape(req_str)
        status_safe = html.escape(status)
        
        table_html += f"""
            <tr>
                <td style="border: 1px solid #ddd; padding: 8px; font-weight: 500;">{nutrient_safe}</td>
                <td style="border: 1px solid #ddd; padding: 8px; text-align: center;">{intake_safe}</td>
                <td style="border: 1px solid #ddd; padding: 8px; text-align: center;">{req_safe}</td>
                <td style="border: 1px solid #ddd; padding: 8px; text-align: center; color: {status_color}; font-weight: bold;">{status_safe}</td>
            </tr>
        """
    
    # Add Ca:P ratio row separately with proper calculation
    if intake.p_g_per_day > 0:
        ca_p_ratio = intake.ca_g_per_day / intake.p_g_per_day
        ratio_str = f"{ca_p_ratio:.1f}:1"
        if 1.5 <= ca_p_ratio <= 3.0:
            ratio_status = "✓ Good"
            ratio_color = "#28a745"
        else:
            ratio_status = "⚠ Check"
            ratio_color = "#ffc107"
    else:
        ratio_str = "N/A"
        ratio_status = "?"
        ratio_color = "#6c757d"
    
    table_html += f"""
        <tr>
            <td style="border: 1px solid #ddd; padding: 8px; font-weight: 500;">{html.escape("Ca:P Ratio")}</td>
            <td style="border: 1px solid #ddd; padding: 8px; text-align: center;">{html.escape(ratio_str)}</td>
            <td style="border: 1px solid #ddd; padding: 8px; text-align: center;">{html.escape("1.5-3.0:1")}</td>
            <td style="border: 1px solid #ddd; padding: 8px; text-align: center; color: {ratio_color}; font-weight: bold;">{html.escape(ratio_status)}</td>
        </tr>
    """
    
    table_html += """
        </tbody>
    </table>
    """
    return table_html

@app.post("/api/plan/pdf", response_class=HTMLResponse)
def generate_plan_pdf(request: PlanPDFRequest):
    """Generate HTML nutrition plan for PDF conversion"""
    analysis = request.analyze_response
    horse = request.horse_profile
    diet = request.diet_input
    
    # Get top 5 recommendations (excluding safety warnings for this section)
    top_recs = [rec for rec in analysis.recommendations[:5] if "⚠️" not in rec.title and "Over safe upper limit" not in rec.title]
    
    # Format safety warnings
    safety_warnings = [rec for rec in analysis.recommendations if "⚠️" in rec.title or "Over safe upper limit" in rec.title]
    
    # Safely escape all user content
    horse_name_safe = html.escape(horse.name)
    discipline_safe = html.escape(horse.discipline.replace('_', ' ').title())
    workload_safe = html.escape(horse.workload_level.replace('_', ' ').title())
    climate_safe = html.escape(horse.climate.title())
    
    # Generate HTML content with escaped values
    html_content = f"""
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="UTF-8">
        <title>EquiFuel Pro Nutrition Plan - {horse_name_safe}</title>
        <style>
            @page {{
                size: A4;
                margin: 1in;
            }}
            body {{
                font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                line-height: 1.4;
                color: #333;
                margin: 0;
                padding: 0;
            }}
            .header {{
                text-align: center;
                border-bottom: 3px solid #2563eb;
                padding-bottom: 20px;
                margin-bottom: 30px;
            }}
            .header h1 {{
                color: #1e40af;
                margin: 0 0 10px 0;
                font-size: 24px;
            }}
            .header .subtitle {{
                color: #6b7280;
                font-size: 14px;
                margin: 5px 0;
            }}
            .section {{
                margin-bottom: 25px;
                page-break-inside: avoid;
            }}
            .section h2 {{
                color: #1e40af;
                border-left: 4px solid #2563eb;
                padding-left: 10px;
                margin-bottom: 15px;
                font-size: 18px;
            }}
            .horse-info {{
                background-color: #f8f9fa;
                padding: 15px;
                border-radius: 8px;
                display: grid;
                grid-template-columns: 1fr 1fr;
                gap: 15px;
            }}
            .horse-info div {{
                margin: 5px 0;
            }}
            .horse-info strong {{
                color: #374151;
            }}
            .recommendation {{
                border: 1px solid #e5e7eb;
                border-radius: 6px;
                padding: 15px;
                margin-bottom: 15px;
                background-color: #ffffff;
            }}
            .recommendation h3 {{
                color: #1f2937;
                margin: 0 0 8px 0;
                font-size: 16px;
            }}
            .recommendation .why {{
                color: #4b5563;
                font-style: italic;
                margin-bottom: 8px;
            }}
            .recommendation .how {{
                color: #374151;
                margin-bottom: 8px;
            }}
            .recommendation .risk {{
                color: #dc2626;
                font-size: 14px;
                background-color: #fef2f2;
                padding: 8px;
                border-radius: 4px;
                border-left: 3px solid #dc2626;
            }}
            .safety-warning {{
                background-color: #fef2f2;
                border: 2px solid #dc2626;
                border-radius: 8px;
                padding: 15px;
                margin-bottom: 20px;
            }}
            .safety-warning h3 {{
                color: #dc2626;
                margin: 0 0 10px 0;
            }}
            .footer {{
                text-align: center;
                color: #6b7280;
                font-size: 12px;
                border-top: 1px solid #e5e7eb;
                padding-top: 15px;
                margin-top: 30px;
            }}
            table {{
                font-size: 14px;
            }}
        </style>
    </head>
    <body>
        <div class="header">
            <h1>EquiFuel Pro Nutrition Plan</h1>
            <div class="subtitle">Professional Equine Sports Nutrition Analysis</div>
            <div class="subtitle">Generated on {datetime.now().strftime('%B %d, %Y')}</div>
        </div>

        <div class="section">
            <h2>Horse Profile</h2>
            <div class="horse-info">
                <div><strong>Name:</strong> {horse_name_safe}</div>
                <div><strong>Weight:</strong> {horse.weight_kg} kg</div>
                <div><strong>Age:</strong> {horse.age_years} years</div>
                <div><strong>Discipline:</strong> {discipline_safe}</div>
                <div><strong>Workload:</strong> {workload_safe}</div>
                <div><strong>Climate:</strong> {climate_safe}</div>
            </div>
        </div>

        <div class="section">
            <h2>Nutritional Analysis - Intake vs Requirements</h2>
            {format_nutrient_table(analysis.intake, analysis.requirements)}
        </div>"""
        
    # Add safety warnings section with escaped content
    if safety_warnings:
        for rec in safety_warnings:
            title_safe = html.escape(rec.title)
            why_safe = html.escape(rec.why) if rec.why else ""
            how_safe = html.escape(rec.how_to_apply) if rec.how_to_apply else ""
            risk_safe = html.escape(rec.risk_notes) if rec.risk_notes else ""
            
            html_content += f"""
        <div class="safety-warning">
            <h3>{title_safe}</h3>
            <div><strong>Issue:</strong> {why_safe}</div>
            <div><strong>Action:</strong> {how_safe}</div>
            {f'<div class="risk"><strong>Important:</strong> {risk_safe}</div>' if risk_safe else ''}
        </div>"""

    html_content += """
        <div class="section">
            <h2>Top Nutrition Recommendations</h2>"""
    
    # Add recommendations with escaped content
    for rec in top_recs:
        title_safe = html.escape(rec.title)
        why_safe = html.escape(rec.why) if rec.why else ""
        how_safe = html.escape(rec.how_to_apply) if rec.how_to_apply else ""
        risk_safe = html.escape(rec.risk_notes) if rec.risk_notes else ""
        
        html_content += f"""
            <div class="recommendation">
                <h3>{title_safe}</h3>
                <div class="why"><strong>Why:</strong> {why_safe}</div>
                <div class="how"><strong>How to Apply:</strong> {how_safe}</div>
                {f'<div class="risk"><strong>Caution:</strong> {risk_safe}</div>' if risk_safe else ''}
            </div>"""

    html_content += """
        </div>

        <div class="footer">
            <p>This analysis is for educational purposes and should be reviewed with a qualified equine nutritionist or veterinarian.</p>
            <p>EquiFuel Pro - Professional Equine Sports Nutrition Management</p>
        </div>
    </body>
    </html>
    """
    
    return HTMLResponse(content=html_content)


# Helper functions for new endpoints
def calculate_scoops(amount_grams: float, amount_ml: float, item_type: str, form: str = "powder") -> str:
    """Calculate scoop equivalents for feed items"""
    # Scoop constants as specified in requirements
    SCOOP_CONSTANTS = {
        "oil_ml_per_scoop": 120,  # 120 ml oil = 1 scoop
        "pellets_g_per_cup": 100,  # 1 cup pellets = 100g
        "powder_g_per_scoop": 15,  # Approximate for powder supplements
    }
    
    if item_type == "supplement" and form == "liquid" and amount_ml:
        scoops = amount_ml / SCOOP_CONSTANTS["oil_ml_per_scoop"]
        return f"{scoops:.1f} scoops" if scoops >= 1 else f"{amount_ml:.0f} ml"
    elif item_type in ["feed", "forage"] and amount_grams:
        cups = amount_grams / SCOOP_CONSTANTS["pellets_g_per_cup"]
        return f"{cups:.1f} cups" if cups >= 1 else f"{amount_grams:.0f} g"
    elif item_type == "supplement" and amount_grams:
        scoops = amount_grams / SCOOP_CONSTANTS["powder_g_per_scoop"]
        return f"{scoops:.1f} scoops" if scoops >= 1 else f"{amount_grams:.0f} g"
    
    return f"{amount_grams:.0f} g" if amount_grams else f"{amount_ml:.0f} ml"


def generate_share_token() -> str:
    """Generate a secure random token for sharing"""
    return secrets.token_urlsafe(32)


# New endpoints for feed sheet and sharing
@app.get("/api/feedsheet", response_model=FeedSheetResponse)
def get_feed_sheet(horse_id: int, db: Session = Depends(get_db)):
    """Generate a printable feed sheet for a horse"""
    from .models import Horse, Diet, DietForage, DietFeed, DietSupplement
    from .models import LibrarySupplement, LibraryFeed, ForageLot
    
    # Get horse info
    horse = db.query(Horse).filter(Horse.id == horse_id).first()
    if not horse:
        raise HTTPException(status_code=404, detail="Horse not found")
    
    # Get the most recent diet for this horse
    diet = db.query(Diet).filter(Diet.horse_id == horse_id).order_by(Diet.created_at.desc()).first()
    if not diet:
        raise HTTPException(status_code=404, detail="No diet found for this horse")
    
    items = []
    meals = ["AM", "Lunch", "PM"]
    
    # Process forages - assume split evenly across meals
    diet_forages = db.query(DietForage).filter(DietForage.diet_id == diet.id).all()
    for diet_forage in diet_forages:
        forage_lot = db.query(ForageLot).filter(ForageLot.id == diet_forage.forage_lot_id).first()
        if forage_lot:
            amount_per_meal = diet_forage.amount_kg_per_day * 1000 / len(meals)  # Convert to grams and split
            for meal in meals:
                scoops = calculate_scoops(amount_per_meal, 0, "forage")
                items.append(FeedSheetItem(
                    meal=meal,
                    item_type="forage",
                    name=forage_lot.name,
                    amount_grams=amount_per_meal,
                    scoops=scoops
                ))
    
    # Process feeds - assume split between AM and PM meals
    diet_feeds = db.query(DietFeed).filter(DietFeed.diet_id == diet.id).all()
    for diet_feed in diet_feeds:
        feed = db.query(LibraryFeed).filter(LibraryFeed.id == diet_feed.feed_id).first()
        if feed:
            amount_per_meal = diet_feed.amount_kg_per_day * 1000 / 2  # Convert to grams and split between AM/PM
            for meal in ["AM", "PM"]:
                scoops = calculate_scoops(amount_per_meal, 0, "feed")
                items.append(FeedSheetItem(
                    meal=meal,
                    item_type="feed",
                    name=feed.name,
                    amount_grams=amount_per_meal,
                    scoops=scoops
                ))
    
    # Process supplements - assume all in AM meal
    diet_supplements = db.query(DietSupplement).filter(DietSupplement.diet_id == diet.id).all()
    for diet_supplement in diet_supplements:
        supplement = db.query(LibrarySupplement).filter(LibrarySupplement.id == diet_supplement.supplement_id).first()
        if supplement:
            # Convert servings to grams/ml based on serving size
            amount_g = diet_supplement.servings_per_day * (supplement.serving_size_g or 15)
            scoops = calculate_scoops(amount_g, 0, "supplement", supplement.form or "powder")
            
            notes = ""
            if supplement.doping_flag_bool:
                notes = "⚠️ Competition Risk - Check regulations before competing"
            
            items.append(FeedSheetItem(
                meal="AM",
                item_type="supplement",
                name=supplement.name,
                amount_grams=amount_g,
                scoops=scoops,
                notes=notes
            ))
    
    scoop_constants = {
        "Oil": "120 ml = 1 scoop",
        "Pellets/Feed": "100 g = 1 cup",
        "Powder Supplements": "15 g = 1 scoop"
    }
    
    return FeedSheetResponse(
        horse_name=horse.name,
        created_date=datetime.now().strftime("%Y-%m-%d"),
        items=items,
        scoop_constants=scoop_constants
    )


@app.post("/api/share", response_model=ShareTokenResponse)
def create_share_link(request: ShareTokenCreate, db: Session = Depends(get_db)):
    """Create a shareable read-only link for a horse's diet analysis"""
    from .models import Horse, ShareToken
    
    # Verify horse exists
    horse = db.query(Horse).filter(Horse.id == request.horse_id).first()
    if not horse:
        raise HTTPException(status_code=404, detail="Horse not found")
    
    # Generate token
    token = generate_share_token()
    
    # Save token to database
    share_token = ShareToken(
        token=token,
        horse_id=request.horse_id
    )
    db.add(share_token)
    db.commit()
    
    # Return token and share URL
    share_url = f"/share/{token}"
    return ShareTokenResponse(
        token=token,
        share_url=share_url
    )


@app.get("/api/share/{token}", response_model=ShareResponse)
def get_shared_diet(token: str, db: Session = Depends(get_db)):
    """Get read-only access to a diet analysis via share token"""
    from .models import ShareToken, Horse, Diet
    
    # Find token
    share_token = db.query(ShareToken).filter(ShareToken.token == token).first()
    if not share_token:
        raise HTTPException(status_code=404, detail="Share link not found or expired")
    
    # Get horse
    horse = db.query(Horse).filter(Horse.id == share_token.horse_id).first()
    if not horse:
        raise HTTPException(status_code=404, detail="Horse not found")
    
    # Get most recent diet
    diet = db.query(Diet).filter(Diet.horse_id == horse.id).order_by(Diet.created_at.desc()).first()
    if not diet:
        raise HTTPException(status_code=404, detail="No diet found for this horse")
    
    # Build horse profile from horse data
    horse_profile = HorseProfile(
        name=horse.name,
        weight_kg=horse.weight_kg,
        age_years=int(horse.age_years or 10),
        discipline="general",  # Default since not stored in horse model yet
        workload_level=horse.activity_level or "moderate"
    )
    
    # Create a basic diet input and run analysis
    diet_input = DietInput(forages=[], feeds=[], supplements=[])
    
    # Run analysis to get current results
    reqs = estimate_requirements(horse_profile, None)
    intake = analyze_intake(diet_input, horse.weight_kg, db)
    gaps = compare(intake, reqs)
    recs = recommend(intake, reqs, horse_profile, diet_input, None)
    
    analysis_result = AnalyzeResponse(
        requirements=reqs,
        intake=intake,
        gaps=gaps,
        recommendations=recs
    )
    
    return ShareResponse(
        horse_profile=horse_profile,
        analysis_result=analysis_result,
        created_at=share_token.created_at
    )