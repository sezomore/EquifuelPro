"""
Database seeding functions for equine nutrition library data

Provides realistic nutritional values for common forages, feeds, and supplements
used in equine nutrition management. All values are based on typical analysis
ranges and industry standards.
"""

from sqlalchemy.orm import Session
from sqlalchemy import select
from typing import List, Dict, Any
import logging
from .models import LibraryForage, LibraryFeed, LibrarySupplement
from .db import SessionLocal

logger = logging.getLogger(__name__)


def get_or_create_forage(db: Session, name: str, **kwargs) -> LibraryForage:
    """Get existing forage or create new one with upsert behavior"""
    stmt = select(LibraryForage).where(LibraryForage.name == name)
    existing = db.execute(stmt).scalar_one_or_none()
    
    if existing:
        # Update existing record
        for key, value in kwargs.items():
            setattr(existing, key, value)
        return existing
    else:
        # Create new record
        new_forage = LibraryForage(name=name, **kwargs)
        db.add(new_forage)
        return new_forage


def get_or_create_feed(db: Session, name: str, **kwargs) -> LibraryFeed:
    """Get existing feed or create new one with upsert behavior"""
    stmt = select(LibraryFeed).where(LibraryFeed.name == name)
    existing = db.execute(stmt).scalar_one_or_none()
    
    if existing:
        # Update existing record
        for key, value in kwargs.items():
            setattr(existing, key, value)
        return existing
    else:
        # Create new record
        new_feed = LibraryFeed(name=name, **kwargs)
        db.add(new_feed)
        return new_feed


def get_or_create_supplement(db: Session, name: str, **kwargs) -> LibrarySupplement:
    """Get existing supplement or create new one with upsert behavior"""
    stmt = select(LibrarySupplement).where(LibrarySupplement.name == name)
    existing = db.execute(stmt).scalar_one_or_none()
    
    if existing:
        # Update existing record
        for key, value in kwargs.items():
            setattr(existing, key, value)
        return existing
    else:
        # Create new record
        new_supplement = LibrarySupplement(name=name, **kwargs)
        db.add(new_supplement)
        return new_supplement


def seed_forages(db: Session) -> List[LibraryForage]:
    """Seed common forage types with realistic nutritional values"""
    
    forages_data = [
        {
            "name": "Timothy Hay",
            "category": "hay",
            "description": "High-quality timothy hay, first cutting. Low protein, moderate energy, excellent for maintenance and weight management.",
            "dry_matter_percent": 90.0,
            "de_mcal_per_kg": 2.0,
            "crude_protein_percent": 9.0,  # Typical timothy CP
            "ndf_percent": 65.0,
            "adf_percent": 35.0,
            "calcium_percent": 0.4,
            "phosphorus_percent": 0.22,
            "magnesium_percent": 0.12,
            "potassium_percent": 1.8
        },
        {
            "name": "Alfalfa Hay",
            "category": "hay", 
            "description": "Premium alfalfa hay, leafy with good color. High protein and calcium, excellent for performance horses and growing animals.",
            "dry_matter_percent": 90.0,
            "de_mcal_per_kg": 2.2,
            "crude_protein_percent": 18.0,  # Typical alfalfa CP
            "ndf_percent": 42.0,
            "adf_percent": 28.0,
            "calcium_percent": 1.35,  # High calcium in alfalfa
            "phosphorus_percent": 0.24,
            "magnesium_percent": 0.28,
            "potassium_percent": 2.4
        },
        {
            "name": "Mixed Grass Pasture",
            "category": "pasture",
            "description": "Fresh mixed grass pasture in active growth phase. Quality varies by season, management, and grass species.",
            "dry_matter_percent": 25.0,  # Fresh pasture DM
            "de_mcal_per_kg": 2.4,
            "crude_protein_percent": 12.0,
            "ndf_percent": 50.0,
            "adf_percent": 28.0,
            "calcium_percent": 0.45,
            "phosphorus_percent": 0.35,
            "magnesium_percent": 0.18,
            "potassium_percent": 2.5
        },
        {
            "name": "Orchard Grass Hay",
            "category": "hay",
            "description": "Quality orchard grass hay, mid-maturity cutting. Good palatability and digestibility.",
            "dry_matter_percent": 88.0,
            "de_mcal_per_kg": 2.1,
            "crude_protein_percent": 11.0,
            "ndf_percent": 58.0,
            "adf_percent": 32.0,
            "calcium_percent": 0.38,
            "phosphorus_percent": 0.28,
            "magnesium_percent": 0.15,
            "potassium_percent": 2.0
        }
    ]
    
    forages = []
    for forage_data in forages_data:
        forage = get_or_create_forage(db, **forage_data)
        forages.append(forage)
    
    logger.info(f"Seeded {len(forages)} forage entries")
    return forages


def seed_feeds(db: Session) -> List[LibraryFeed]:
    """Seed common commercial feed types with realistic nutritional values"""
    
    feeds_data = [
        {
            "name": "Performance Mix - Moderate Starch",
            "manufacturer": "EquiFuel Nutrition",
            "category": "concentrate", 
            "description": "Textured sweet feed for performance horses. Balanced nutrition with moderate starch levels, fortified with vitamins and minerals.",
            "dry_matter_percent": 90.0,
            "de_mcal_per_kg": 3.2,
            "crude_protein_percent": 14.0,
            "crude_fat_percent": 6.0,
            "crude_fiber_percent": 12.0,
            "starch_percent": 28.0,  # Moderate starch
            "sugar_percent": 8.0,
            "calcium_percent": 0.85,
            "phosphorus_percent": 0.55,
            "magnesium_percent": 0.25,
            "potassium_percent": 1.2,
            "sodium_percent": 0.35,
            "vitamin_a_iu_per_kg": 12000.0,
            "vitamin_d_iu_per_kg": 2000.0,
            "vitamin_e_iu_per_kg": 200.0
        },
        {
            "name": "Low-Starch Balancer",
            "manufacturer": "EquiFuel Nutrition",
            "category": "balancer",
            "description": "Low-intake balancer pellet for horses needing vitamin/mineral fortification without excess calories. High in fat and fiber.",
            "dry_matter_percent": 91.0,
            "de_mcal_per_kg": 2.8,
            "crude_protein_percent": 25.0,  # High protein concentration
            "crude_fat_percent": 8.0,
            "crude_fiber_percent": 18.0,
            "starch_percent": 8.0,  # Very low starch
            "sugar_percent": 4.0,
            "calcium_percent": 1.8,  # Highly fortified
            "phosphorus_percent": 1.2,
            "magnesium_percent": 0.6,
            "potassium_percent": 1.5,
            "sodium_percent": 0.8,
            "vitamin_a_iu_per_kg": 30000.0,
            "vitamin_d_iu_per_kg": 5000.0,
            "vitamin_e_iu_per_kg": 800.0
        },
        {
            "name": "Whole Oats",
            "manufacturer": "Local Feed Mill",
            "category": "grain",
            "description": "Clean, whole oats. Traditional grain for horses, high in starch and easily digestible energy.",
            "dry_matter_percent": 89.0,
            "de_mcal_per_kg": 3.0,
            "crude_protein_percent": 11.5,
            "crude_fat_percent": 4.0,
            "crude_fiber_percent": 11.0,
            "starch_percent": 45.0,  # High starch - traditional grain
            "sugar_percent": 2.0,
            "calcium_percent": 0.08,  # Low calcium in oats
            "phosphorus_percent": 0.35,
            "magnesium_percent": 0.12,
            "potassium_percent": 0.45,
            "sodium_percent": 0.02,
            "vitamin_a_iu_per_kg": 0.0,  # Minimal vitamins in plain oats
            "vitamin_d_iu_per_kg": 0.0,
            "vitamin_e_iu_per_kg": 15.0
        },
        {
            "name": "Beet Pulp Pellets",
            "manufacturer": "Fiber Solutions",
            "category": "fiber",
            "description": "Dried sugar beet pulp pellets. Excellent source of digestible fiber and safe energy for all horses.",
            "dry_matter_percent": 92.0,
            "de_mcal_per_kg": 2.6,
            "crude_protein_percent": 9.0,
            "crude_fat_percent": 0.8,
            "crude_fiber_percent": 19.0,
            "starch_percent": 1.0,  # Very low starch
            "sugar_percent": 6.0,
            "calcium_percent": 0.6,
            "phosphorus_percent": 0.08,
            "magnesium_percent": 0.2,
            "potassium_percent": 0.8,
            "sodium_percent": 0.25,
            "vitamin_a_iu_per_kg": 0.0,
            "vitamin_d_iu_per_kg": 0.0,
            "vitamin_e_iu_per_kg": 5.0
        }
    ]
    
    feeds = []
    for feed_data in feeds_data:
        feed = get_or_create_feed(db, **feed_data)
        feeds.append(feed)
    
    logger.info(f"Seeded {len(feeds)} feed entries")
    return feeds


def seed_supplements(db: Session) -> List[LibrarySupplement]:
    """Seed common supplement types with realistic nutritional values"""
    
    supplements_data = [
        {
            "name": "Plain Salt",
            "manufacturer": "Morton Salt",
            "category": "mineral",
            "form": "granules",
            "serving_size_g": 30.0,  # 1 oz serving
            "description": "Pure sodium chloride for daily electrolyte supplementation. Essential for all horses, especially those in work.",
            "de_mcal_per_serving": 0.0,
            "crude_protein_g_per_serving": 0.0,
            "sodium_g_per_serving": 12.0,  # ~40% of salt is sodium
            "chloride_g_per_serving": 18.0,  # ~60% of salt is chloride
        },
        {
            "name": "Cold-Pressed Flax Oil",
            "manufacturer": "Omega Fields",
            "category": "oil",
            "form": "liquid",
            "serving_size_g": 60.0,  # ~60ml serving
            "description": "Premium flax oil, cold-pressed. Excellent source of omega-3 fatty acids and concentrated energy.",
            "de_mcal_per_serving": 0.53,  # ~8.8 Mcal/kg * 0.06 kg
            "crude_protein_g_per_serving": 0.0,
            "vitamin_e_iu_per_serving": 8.0,  # Natural vitamin E in oil
        },
        {
            "name": "Algae-Based Omega-3 Oil",
            "manufacturer": "Marine Source Nutrition", 
            "category": "oil",
            "form": "liquid",
            "serving_size_g": 30.0,
            "description": "Concentrated DHA and EPA from marine algae. Supports joint health and anti-inflammatory response.",
            "de_mcal_per_serving": 0.26,
            "crude_protein_g_per_serving": 0.0,
            "vitamin_e_iu_per_serving": 12.0,  # Added as antioxidant
        },
        {
            "name": "Natural Vitamin E (d-alpha Tocopherol)",
            "manufacturer": "Vita-Tech",
            "category": "vitamin",
            "form": "powder",
            "serving_size_g": 5.0,
            "description": "Natural vitamin E supplement. More bioavailable than synthetic forms. Critical antioxidant for athletic horses.",
            "de_mcal_per_serving": 0.0,
            "crude_protein_g_per_serving": 0.0,
            "vitamin_e_iu_per_serving": 1000.0,  # Concentrated vitamin E
        },
        {
            "name": "MSM (Methylsulfonylmethane)",
            "manufacturer": "Joint Support Plus",
            "category": "joint",
            "form": "powder", 
            "serving_size_g": 15.0,
            "description": "Organic sulfur compound supporting joint health and recovery. Popular supplement for performance horses.",
            "de_mcal_per_serving": 0.0,
            "crude_protein_g_per_serving": 0.0,
        },
        {
            "name": "Electrolyte Mix - Performance",
            "manufacturer": "Hydration Solutions",
            "category": "electrolyte",
            "form": "powder",
            "serving_size_g": 50.0,
            "description": "Balanced electrolyte formula for horses in training and competition. Replaces minerals lost through sweat.",
            "de_mcal_per_serving": 0.0,
            "crude_protein_g_per_serving": 0.0,
            "sodium_g_per_serving": 8.0,
            "potassium_g_per_serving": 12.0,
            "chloride_g_per_serving": 15.0,
            "magnesium_g_per_serving": 2.0,
            "calcium_g_per_serving": 1.5,
        },
        {
            "name": "Amino Acid Protein Balancer",
            "manufacturer": "Performance Nutrition",
            "category": "protein",
            "form": "pellet",
            "serving_size_g": 200.0,
            "description": "High-quality protein supplement with balanced amino acid profile. Supports muscle development and recovery.",
            "de_mcal_per_serving": 0.65,
            "crude_protein_g_per_serving": 160.0,  # 80% protein
            "lysine_g_per_serving": 7.0,  # High lysine content
            "calcium_g_per_serving": 12.0,
            "phosphorus_g_per_serving": 8.0,
            "magnesium_g_per_serving": 3.0,
            "vitamin_a_iu_per_serving": 5000.0,
            "vitamin_e_iu_per_serving": 100.0,
        },
        {
            "name": "Biotin + Zinc Hoof Supplement",
            "manufacturer": "Hoof Health Solutions",
            "category": "hoof",
            "form": "pellet",
            "serving_size_g": 25.0,
            "description": "Targeted hoof health supplement with biotin, zinc, and methionine. Supports hoof wall strength and growth.",
            "de_mcal_per_serving": 0.08,
            "crude_protein_g_per_serving": 8.0,
            "zinc_mg_per_serving": 200.0,
            "copper_mg_per_serving": 40.0,
            "selenium_mg_per_serving": 3.0,
            "vitamin_a_iu_per_serving": 2500.0,
            "vitamin_e_iu_per_serving": 50.0,
        }
    ]
    
    supplements = []
    for supplement_data in supplements_data:
        supplement = get_or_create_supplement(db, **supplement_data)
        supplements.append(supplement)
    
    logger.info(f"Seeded {len(supplements)} supplement entries")
    return supplements


def seed_all_library_data(db: Session) -> Dict[str, int]:
    """Seed all library data and return counts"""
    
    logger.info("Starting database seeding...")
    
    # Seed all data types
    forages = seed_forages(db)
    feeds = seed_feeds(db)
    supplements = seed_supplements(db)
    
    # Commit all changes
    db.commit()
    
    counts = {
        "forages": len(forages),
        "feeds": len(feeds), 
        "supplements": len(supplements),
        "total": len(forages) + len(feeds) + len(supplements)
    }
    
    logger.info(f"Database seeding complete: {counts}")
    return counts


def run_seeds():
    """Main function to run all seeding operations"""
    db = SessionLocal()
    try:
        return seed_all_library_data(db)
    finally:
        db.close()


if __name__ == "__main__":
    # Allow direct execution for testing
    logging.basicConfig(level=logging.INFO)
    result = run_seeds()
    print(f"Seeding completed: {result}")