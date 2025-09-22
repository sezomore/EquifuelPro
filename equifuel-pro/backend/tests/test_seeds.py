"""
Tests for database seeding functionality

Verifies that seed data is correctly inserted and contains expected values
for common equine nutrition components.
"""

import pytest
from sqlalchemy import select
from sqlalchemy.orm import Session
from app.models import LibraryForage, LibraryFeed, LibrarySupplement
from app.seeds import seed_forages, seed_feeds, seed_supplements, seed_all_library_data
from app.db import SessionLocal, engine, Base


@pytest.fixture(scope="function")
def test_db():
    """Create a fresh database session for each test"""
    # Create all tables for testing
    Base.metadata.create_all(bind=engine)
    
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
        # Clean up tables after each test
        Base.metadata.drop_all(bind=engine)
        Base.metadata.create_all(bind=engine)


class TestSeedForages:
    """Test forage seeding functionality"""
    
    def test_seed_forages_creates_entries(self, test_db: Session):
        """Test that forage seeding creates expected entries"""
        forages = seed_forages(test_db)
        test_db.commit()
        
        # Should create at least the main forages
        assert len(forages) >= 3
        
        # Verify specific entries exist
        forage_names = [f.name for f in forages]
        assert "Timothy Hay" in forage_names
        assert "Alfalfa Hay" in forage_names  
        assert "Mixed Grass Pasture" in forage_names
    
    def test_timothy_hay_values(self, test_db: Session):
        """Test Timothy hay has expected nutritional values"""
        seed_forages(test_db)
        test_db.commit()
        
        stmt = select(LibraryForage).where(LibraryForage.name == "Timothy Hay")
        timothy = test_db.execute(stmt).scalar_one()
        
        # Verify canonical Timothy hay values
        assert timothy.crude_protein_percent == 9.0  # Typical timothy CP
        assert timothy.dry_matter_percent == 90.0
        assert timothy.de_mcal_per_kg == 2.0
        assert timothy.category == "hay"
        assert timothy.calcium_percent == 0.4
        assert timothy.phosphorus_percent == 0.22
    
    def test_alfalfa_hay_values(self, test_db: Session):
        """Test Alfalfa hay has expected nutritional values"""
        seed_forages(test_db)
        test_db.commit()
        
        stmt = select(LibraryForage).where(LibraryForage.name == "Alfalfa Hay")
        alfalfa = test_db.execute(stmt).scalar_one()
        
        # Verify canonical Alfalfa hay values
        assert alfalfa.crude_protein_percent == 18.0  # High protein in alfalfa
        assert alfalfa.dry_matter_percent == 90.0
        assert alfalfa.de_mcal_per_kg == 2.2
        assert alfalfa.calcium_percent == 1.35  # High calcium in alfalfa
        assert alfalfa.calcium_percent > 1.0  # Should be notably high
    
    def test_pasture_values(self, test_db: Session):
        """Test pasture has expected values for fresh grass"""
        seed_forages(test_db)
        test_db.commit()
        
        stmt = select(LibraryForage).where(LibraryForage.name == "Mixed Grass Pasture")
        pasture = test_db.execute(stmt).scalar_one()
        
        # Verify pasture-specific values
        assert pasture.dry_matter_percent == 25.0  # Fresh pasture is ~25% DM
        assert pasture.crude_protein_percent == 12.0
        assert pasture.category == "pasture"


class TestSeedFeeds:
    """Test feed seeding functionality"""
    
    def test_seed_feeds_creates_entries(self, test_db: Session):
        """Test that feed seeding creates expected entries"""
        feeds = seed_feeds(test_db)
        test_db.commit()
        
        # Should create at least the main feeds
        assert len(feeds) >= 3
        
        # Verify specific entries exist
        feed_names = [f.name for f in feeds]
        assert "Performance Mix - Moderate Starch" in feed_names
        assert "Low-Starch Balancer" in feed_names
        assert "Whole Oats" in feed_names
    
    def test_performance_mix_values(self, test_db: Session):
        """Test Performance Mix has expected nutritional values"""
        seed_feeds(test_db)
        test_db.commit()
        
        stmt = select(LibraryFeed).where(LibraryFeed.name == "Performance Mix - Moderate Starch")
        perf_mix = test_db.execute(stmt).scalar_one()
        
        # Verify performance feed characteristics
        assert perf_mix.crude_protein_percent == 14.0
        assert perf_mix.starch_percent == 28.0  # Moderate starch
        assert perf_mix.de_mcal_per_kg == 3.2
        assert perf_mix.category == "concentrate"
        assert perf_mix.vitamin_e_iu_per_kg == 200.0  # Fortified
    
    def test_low_starch_balancer_values(self, test_db: Session):
        """Test Low-Starch Balancer has expected values"""
        seed_feeds(test_db)
        test_db.commit()
        
        stmt = select(LibraryFeed).where(LibraryFeed.name == "Low-Starch Balancer")
        balancer = test_db.execute(stmt).scalar_one()
        
        # Verify low-starch characteristics  
        assert balancer.starch_percent == 8.0  # Very low starch
        assert balancer.crude_protein_percent == 25.0  # High protein concentration
        assert balancer.category == "balancer"
        assert balancer.vitamin_e_iu_per_kg == 800.0  # Highly fortified
    
    def test_oats_values(self, test_db: Session):
        """Test Oats have expected traditional grain values"""
        seed_feeds(test_db)
        test_db.commit()
        
        stmt = select(LibraryFeed).where(LibraryFeed.name == "Whole Oats")
        oats = test_db.execute(stmt).scalar_one()
        
        # Verify oats characteristics
        assert oats.starch_percent == 45.0  # High starch - traditional grain
        assert oats.crude_protein_percent == 11.5
        assert oats.category == "grain"
        assert oats.calcium_percent == 0.08  # Low calcium in oats
        assert oats.vitamin_e_iu_per_kg == 15.0  # Minimal fortification


class TestSeedSupplements:
    """Test supplement seeding functionality"""
    
    def test_seed_supplements_creates_entries(self, test_db: Session):
        """Test that supplement seeding creates expected entries"""
        supplements = seed_supplements(test_db)
        test_db.commit()
        
        # Should create at least the main supplements
        assert len(supplements) >= 5
        
        # Verify specific entries exist
        supplement_names = [s.name for s in supplements]
        assert "Plain Salt" in supplement_names
        assert "Cold-Pressed Flax Oil" in supplement_names
        assert "Natural Vitamin E (d-alpha Tocopherol)" in supplement_names
        assert "MSM (Methylsulfonylmethane)" in supplement_names
    
    def test_plain_salt_values(self, test_db: Session):
        """Test Plain Salt has expected electrolyte values"""
        seed_supplements(test_db)
        test_db.commit()
        
        stmt = select(LibrarySupplement).where(LibrarySupplement.name == "Plain Salt")
        salt = test_db.execute(stmt).scalar_one()
        
        # Verify salt composition
        assert salt.sodium_g_per_serving == 12.0  # ~40% of salt is sodium
        assert salt.chloride_g_per_serving == 18.0  # ~60% of salt is chloride
        assert salt.serving_size_g == 30.0  # 1 oz serving
        assert salt.category == "mineral"
        assert salt.de_mcal_per_serving == 0.0  # No energy in salt
    
    def test_flax_oil_values(self, test_db: Session):
        """Test Flax Oil has expected energy and serving values"""
        seed_supplements(test_db)
        test_db.commit()
        
        stmt = select(LibrarySupplement).where(LibrarySupplement.name == "Cold-Pressed Flax Oil")
        flax_oil = test_db.execute(stmt).scalar_one()
        
        # Verify oil characteristics
        assert flax_oil.de_mcal_per_serving == 0.53  # High energy density
        assert flax_oil.serving_size_g == 60.0  # ~60ml serving
        assert flax_oil.category == "oil"
        assert flax_oil.form == "liquid"
    
    def test_vitamin_e_values(self, test_db: Session):
        """Test Vitamin E supplement has expected potency"""
        seed_supplements(test_db)
        test_db.commit()
        
        stmt = select(LibrarySupplement).where(LibrarySupplement.name == "Natural Vitamin E (d-alpha Tocopherol)")
        vit_e = test_db.execute(stmt).scalar_one()
        
        # Verify vitamin E potency
        assert vit_e.vitamin_e_iu_per_serving == 1000.0  # High potency
        assert vit_e.serving_size_g == 5.0  # Small serving size
        assert vit_e.category == "vitamin"
        assert vit_e.form == "powder"
    
    def test_electrolyte_mix_values(self, test_db: Session):
        """Test Electrolyte Mix has balanced mineral profile"""
        seed_supplements(test_db)
        test_db.commit()
        
        stmt = select(LibrarySupplement).where(LibrarySupplement.name == "Electrolyte Mix - Performance")
        electrolytes = test_db.execute(stmt).scalar_one()
        
        # Verify electrolyte balance
        assert electrolytes.sodium_g_per_serving == 8.0
        assert electrolytes.potassium_g_per_serving == 12.0
        assert electrolytes.chloride_g_per_serving == 15.0
        assert electrolytes.magnesium_g_per_serving == 2.0
        assert electrolytes.category == "electrolyte"


class TestIdempotentSeeding:
    """Test that seeding is idempotent (can be run multiple times safely)"""
    
    def test_multiple_seeding_runs(self, test_db: Session):
        """Test that running seeding multiple times doesn't create duplicates"""
        
        # Run seeding first time
        result1 = seed_all_library_data(test_db)
        
        # Get counts after first run
        forages_count1 = test_db.query(LibraryForage).count()
        feeds_count1 = test_db.query(LibraryFeed).count()
        supplements_count1 = test_db.query(LibrarySupplement).count()
        
        # Run seeding second time
        result2 = seed_all_library_data(test_db)
        
        # Get counts after second run
        forages_count2 = test_db.query(LibraryForage).count()
        feeds_count2 = test_db.query(LibraryFeed).count()
        supplements_count2 = test_db.query(LibrarySupplement).count()
        
        # Counts should be the same (no duplicates created)
        assert forages_count1 == forages_count2
        assert feeds_count1 == feeds_count2 
        assert supplements_count1 == supplements_count2
        
        # Results should be the same
        assert result1 == result2
    
    def test_updating_existing_entries(self, test_db: Session):
        """Test that existing entries are updated, not duplicated"""
        
        # Seed initially
        seed_forages(test_db)
        test_db.commit()
        
        # Get original Timothy hay
        stmt = select(LibraryForage).where(LibraryForage.name == "Timothy Hay")
        timothy_original = test_db.execute(stmt).scalar_one()
        original_protein = timothy_original.crude_protein_percent
        original_id = timothy_original.id
        
        # Modify the timothy entry
        timothy_original.crude_protein_percent = 999.0  # Unrealistic value for testing
        test_db.commit()
        
        # Seed again - should update the existing record
        seed_forages(test_db)
        test_db.commit()
        
        # Check that the entry was updated, not duplicated
        timothy_updated = test_db.execute(stmt).scalar_one()
        
        # Should have same ID but updated values
        assert timothy_updated.id == original_id
        assert timothy_updated.crude_protein_percent == 9.0  # Back to seeded value
        
        # Should still be only one Timothy hay entry
        all_timothy = test_db.query(LibraryForage).filter(LibraryForage.name == "Timothy Hay").all()
        assert len(all_timothy) == 1


class TestSeedingIntegration:
    """Integration tests for complete seeding workflow"""
    
    def test_seed_all_library_data_counts(self, test_db: Session):
        """Test that seed_all_library_data returns correct counts"""
        result = seed_all_library_data(test_db)
        
        # Verify return structure
        assert "forages" in result
        assert "feeds" in result
        assert "supplements" in result
        assert "total" in result
        
        # Verify counts match database
        actual_forages = test_db.query(LibraryForage).count()
        actual_feeds = test_db.query(LibraryFeed).count()
        actual_supplements = test_db.query(LibrarySupplement).count()
        
        assert result["forages"] == actual_forages
        assert result["feeds"] == actual_feeds
        assert result["supplements"] == actual_supplements
        assert result["total"] == actual_forages + actual_feeds + actual_supplements
    
    def test_minimum_expected_entries(self, test_db: Session):
        """Test that seeding creates minimum expected number of entries"""
        result = seed_all_library_data(test_db)
        
        # Should have at least the core entries
        assert result["forages"] >= 3  # Timothy, Alfalfa, Pasture + others
        assert result["feeds"] >= 3    # Performance Mix, Balancer, Oats + others
        assert result["supplements"] >= 5  # Salt, oils, vitamins, etc.
        assert result["total"] >= 11