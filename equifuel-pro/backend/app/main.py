from fastapi import Depends, FastAPI, HTTPException, UploadFile
from fastapi.responses import HTMLResponse
from typing import List
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from .db import get_db
from .schemas import (
    AnalyzeRequest, AnalyzeResponse, WhatIfRequest, WhatIfResponse, 
    HorseProfile, DietInput, Recommendation, SupplementItem, ForageItem,
    ForageLotCreate, ForageLotResponse, PlanPDFRequest
)
from .engine import estimate_requirements, analyze_intake, compare, recommend, check_timing
from .safety import ul_warnings
from .forage_lots import create_forage_lot, get_forage_lots, get_forage_lot, update_forage_lot
from .requirements import get_discipline_presets
import csv
import io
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

# CSV import temporarily disabled - requires python-multipart package

def format_nutrient_table(intake, requirements):
    """Format intake vs requirements as HTML table"""
    nutrients = [
        ("DE (Mcal/day)", f"{intake.de_mcal_per_day:.1f}", f"{requirements.de_mcal_per_day:.1f}"),
        ("Crude Protein (g/day)", f"{intake.cp_g_per_day:.0f}", f"{requirements.cp_g_per_day:.0f}"),
        ("Lysine (g/day)", f"{intake.lysine_g_per_day:.1f}", f"{requirements.lysine_g_per_day:.1f}"),
        ("Sodium (g/day)", f"{intake.na_g_per_day:.1f}", f"{requirements.na_g_per_day:.1f}"),
        ("Potassium (g/day)", f"{intake.k_g_per_day:.1f}", f"{requirements.k_g_per_day:.1f}"),
        ("Chloride (g/day)", f"{intake.cl_g_per_day:.1f}", f"{requirements.cl_g_per_day:.1f}"),
        ("Calcium (g/day)", f"{intake.ca_g_per_day:.1f}", f"{requirements.ca_g_per_day:.1f}"),
        ("Phosphorus (g/day)", f"{intake.p_g_per_day:.1f}", f"{requirements.p_g_per_day:.1f}"),
        ("Ca:P Ratio", f"{intake.ca_g_per_day/max(intake.p_g_per_day, 0.1):.1f}:1" if intake.p_g_per_day > 0 else "N/A", "1.5-3.0:1"),
        ("Vitamin E (IU/day)", f"{intake.vit_e_iu_per_day:.0f}", f"{requirements.vit_e_iu_per_day:.0f}"),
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
    
    for nutrient, intake_val, req_val in nutrients:
        if nutrient == "Ca:P Ratio":
            status = "✓ Good" if "1.5" in req_val else "?"
            status_color = "#28a745" if status == "✓ Good" else "#ffc107"
        else:
            try:
                intake_num = float(intake_val.replace(",", ""))
                req_num = float(req_val.replace(",", ""))
                if intake_num >= req_num * 0.9:
                    status = "✓ Met"
                    status_color = "#28a745"
                elif intake_num >= req_num * 0.7:
                    status = "⚠ Low"
                    status_color = "#ffc107"
                else:
                    status = "✗ Deficit"
                    status_color = "#dc3545"
            except:
                status = "?"
                status_color = "#6c757d"
        
        table_html += f"""
            <tr>
                <td style="border: 1px solid #ddd; padding: 8px; font-weight: 500;">{nutrient}</td>
                <td style="border: 1px solid #ddd; padding: 8px; text-align: center;">{intake_val}</td>
                <td style="border: 1px solid #ddd; padding: 8px; text-align: center;">{req_val}</td>
                <td style="border: 1px solid #ddd; padding: 8px; text-align: center; color: {status_color}; font-weight: bold;">{status}</td>
            </tr>
        """
    
    table_html += """
        </tbody>
    </table>
    """
    return table_html

@app.post("/api/plan/pdf")
def generate_plan_pdf(request: PlanPDFRequest):
    """Generate HTML nutrition plan for PDF conversion"""
    analysis = request.analyze_response
    horse = request.horse_profile
    diet = request.diet_input
    
    # Get top 5 recommendations
    top_recs = analysis.recommendations[:5]
    
    # Format safety warnings
    safety_warnings = [rec for rec in analysis.recommendations if "⚠️" in rec.title or "Over safe upper limit" in rec.title]
    
    # Generate HTML content
    html_content = f"""
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="UTF-8">
        <title>EquiFuel Pro Nutrition Plan - {horse.name}</title>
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
                <div><strong>Name:</strong> {horse.name}</div>
                <div><strong>Weight:</strong> {horse.weight_kg} kg</div>
                <div><strong>Age:</strong> {horse.age_years} years</div>
                <div><strong>Discipline:</strong> {horse.discipline.replace('_', ' ').title()}</div>
                <div><strong>Workload:</strong> {horse.workload_level.replace('_', ' ').title()}</div>
                <div><strong>Climate:</strong> {horse.climate.title()}</div>
            </div>
        </div>

        <div class="section">
            <h2>Nutritional Analysis - Intake vs Requirements</h2>
            {format_nutrient_table(analysis.intake, analysis.requirements)}
        </div>

        {"".join([f'''
        <div class="safety-warning">
            <h3>{rec.title}</h3>
            <div><strong>Issue:</strong> {rec.why}</div>
            <div><strong>Action:</strong> {rec.how_to_apply}</div>
            {f'<div class="risk"><strong>Important:</strong> {rec.risk_notes}</div>' if rec.risk_notes else ''}
        </div>
        ''' for rec in safety_warnings])}

        <div class="section">
            <h2>Top Nutrition Recommendations</h2>
            {"".join([f'''
            <div class="recommendation">
                <h3>{rec.title}</h3>
                <div class="why"><strong>Why:</strong> {rec.why}</div>
                <div class="how"><strong>How to Apply:</strong> {rec.how_to_apply}</div>
                {f'<div class="risk"><strong>Caution:</strong> {rec.risk_notes}</div>' if rec.risk_notes else ''}
            </div>
            ''' for rec in top_recs if "⚠️" not in rec.title])}
        </div>

        <div class="footer">
            <p>This analysis is for educational purposes and should be reviewed with a qualified equine nutritionist or veterinarian.</p>
            <p>EquiFuel Pro - Professional Equine Sports Nutrition Management</p>
        </div>
    </body>
    </html>
    """
    
    return HTMLResponse(content=html_content)