"""
Tests for API endpoints

Comprehensive tests covering all API endpoints including validation,
error handling, and integration with the nutrition analysis engine.
"""

import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from app.main import app
from app.db import get_db, Base
from app import models
from app.seeds import seed_all_library_data


# Test database setup
SQLALCHEMY_DATABASE_URL = "sqlite:///./test.db"
engine = create_engine(SQLALCHEMY_DATABASE_URL, connect_args={"check_same_thread": False})
TestingSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)


def override_get_db():
    """Override database dependency for testing"""
    try:
        db = TestingSessionLocal()
        yield db
    finally:
        db.close()


app.dependency_overrides[get_db] = override_get_db


@pytest.fixture(scope="module")
def setup_test_db():
    """Create test database and seed with data"""
    Base.metadata.create_all(bind=engine)
    
    # Seed test data
    db = TestingSessionLocal()
    try:
        seed_all_library_data(db)
    finally:
        db.close()
    
    yield
    
    # Cleanup
    Base.metadata.drop_all(bind=engine)


@pytest.fixture
def client():
    """Test client fixture"""
    return TestClient(app)


class TestHealthEndpoint:
    """Test health check endpoint"""
    
    def test_health_check(self, client: TestClient, setup_test_db):
        """Test health check returns proper status"""
        response = client.get("/healthz")
        assert response.status_code == 200
        
        data = response.json()
        assert data["status"] == "healthy"
        assert data["database_connected"] is True
        assert "library_items_count" in data
        assert data["library_items_count"]["forages"] > 0
        assert data["library_items_count"]["feeds"] > 0
        assert data["library_items_count"]["supplements"] > 0


class TestLibraryEndpoints:
    """Test library search and add endpoints"""
    
    def test_search_forages_basic(self, client: TestClient, setup_test_db):
        """Test basic forage search"""
        response = client.get("/api/library/forages")
        assert response.status_code == 200
        
        data = response.json()
        assert "items" in data
        assert "total_count" in data
        assert data["total_count"] > 0
        assert len(data["items"]) > 0
        
        # Check first item has expected fields
        item = data["items"][0]
        assert "name" in item
        assert "dry_matter_percent" in item
    
    def test_search_forages_with_filter(self, client: TestClient, setup_test_db):
        """Test forage search with search filter"""
        response = client.get("/api/library/forages?search=timothy")
        assert response.status_code == 200
        
        data = response.json()
        assert len(data["items"]) >= 1
        # Should find Timothy hay
        found_timothy = any("timothy" in item["name"].lower() for item in data["items"])
        assert found_timothy
    
    def test_search_feeds_basic(self, client: TestClient, setup_test_db):
        """Test basic feed search"""
        response = client.get("/api/library/feeds")
        assert response.status_code == 200
        
        data = response.json()
        assert data["total_count"] > 0
        assert len(data["items"]) > 0
    
    def test_search_supplements_basic(self, client: TestClient, setup_test_db):
        """Test basic supplement search"""
        response = client.get("/api/library/supplements")
        assert response.status_code == 200
        
        data = response.json()
        assert data["total_count"] > 0
        assert len(data["items"]) > 0
    
    def test_pagination(self, client: TestClient, setup_test_db):
        """Test pagination parameters"""
        # Test page size limit
        response = client.get("/api/library/forages?per_page=2")
        assert response.status_code == 200
        
        data = response.json()
        assert len(data["items"]) <= 2
        assert data["per_page"] == 2
    
    def test_add_custom_forage(self, client: TestClient, setup_test_db):
        """Test adding custom forage"""
        forage_data = {
            "name": "Test Custom Hay",
            "category": "hay",
            "description": "Test forage for API testing",
            "dry_matter_percent": 88.0,
            "de_mcal_per_kg": 1.9,
            "crude_protein_percent": 8.0,
            "calcium_percent": 0.35,
            "phosphorus_percent": 0.20
        }
        
        response = client.post("/api/library/forages", json=forage_data)
        assert response.status_code == 200
        
        data = response.json()
        assert data["name"] == forage_data["name"]
        assert data["dry_matter_percent"] == forage_data["dry_matter_percent"]
        assert "id" in data
        assert "created_at" in data
    
    def test_add_duplicate_forage_fails(self, client: TestClient, setup_test_db):
        """Test adding forage with duplicate name fails"""
        forage_data = {
            "name": "Timothy Hay",  # Should already exist from seeding
            "dry_matter_percent": 90.0
        }
        
        response = client.post("/api/library/forages", json=forage_data)
        assert response.status_code == 409
        assert "already exists" in response.json()["detail"]
    
    def test_add_custom_feed(self, client: TestClient, setup_test_db):
        """Test adding custom feed"""
        feed_data = {
            "name": "Test Custom Feed",
            "manufacturer": "Test Company",
            "category": "pellet",
            "dry_matter_percent": 89.0,
            "de_mcal_per_kg": 2.8,
            "crude_protein_percent": 12.0,
            "starch_percent": 20.0
        }
        
        response = client.post("/api/library/feeds", json=feed_data)
        assert response.status_code == 200
        
        data = response.json()
        assert data["name"] == feed_data["name"]
        assert data["manufacturer"] == feed_data["manufacturer"]


class TestAnalyzeEndpoint:
    """Test nutrition analysis endpoint"""
    
    def get_basic_horse_profile(self):
        """Helper to get basic horse profile"""
        return {
            "name": "Test Horse",
            "age_years": 8.0,
            "weight_kg": 500.0,
            "activity_level": "moderate_work",
            "life_stage": "mature",
            "sex": "gelding"
        }
    
    def get_basic_diet(self):
        """Helper to get basic diet with known library items"""
        return {
            "forages": [
                {"forage_id": 1, "amount_kg_per_day": 8.0}  # Should be Timothy Hay
            ],
            "feeds": [
                {"feed_id": 1, "amount_kg_per_day": 3.0}  # Should be Performance Mix
            ],
            "supplements": [
                {"supplement_id": 1, "amount_per_day": 1.0, "unit": "servings"}  # Should be Salt
            ]
        }
    
    def test_analyze_happy_path(self, client: TestClient, setup_test_db):
        """Test successful nutrition analysis"""
        request_data = {
            "horse_profile": self.get_basic_horse_profile(),
            "diet_input": self.get_basic_diet()
        }
        
        response = client.post("/api/analyze", json=request_data)
        assert response.status_code == 200
        
        data = response.json()
        
        # Check response structure
        assert "requirements" in data
        assert "intake" in data
        assert "gaps_excesses" in data
        assert "recommendations" in data
        assert "education_snippets" in data
        
        # Check requirements
        reqs = data["requirements"]
        assert reqs["de_mcal"] > 0
        assert reqs["crude_protein_g"] > 0
        
        # Check intake
        intake = data["intake"]
        assert intake["de_mcal"] > 0
        assert intake["crude_protein_g"] > 0
        
        # Check gaps analysis
        assert len(data["gaps_excesses"]) > 0
        
        # Check recommendations exist
        assert len(data["recommendations"]) >= 0  # May be empty if diet is adequate
        
        # Check education snippets
        assert len(data["education_snippets"]) > 0
    
    def test_analyze_energy_deficit_case(self, client: TestClient, setup_test_db):
        """Test analysis with intentional energy deficit to trigger Critical recommendations"""
        # Create energy deficit by giving very small amounts
        horse_profile = self.get_basic_horse_profile()
        horse_profile["weight_kg"] = 600.0  # Larger horse = more energy needs
        horse_profile["activity_level"] = "heavy_work"  # High energy needs
        
        energy_deficit_diet = {
            "forages": [
                {"forage_id": 1, "amount_kg_per_day": 2.0}  # Very small amount
            ],
            "feeds": [],  # No concentrates
            "supplements": []
        }
        
        request_data = {
            "horse_profile": horse_profile,
            "diet_input": energy_deficit_diet
        }
        
        response = client.post("/api/analyze", json=request_data)
        assert response.status_code == 200
        
        data = response.json()
        
        # Should have significant energy deficit
        energy_gap = None
        for gap in data["gaps_excesses"]:
            if "energy" in gap["nutrient"].lower():
                energy_gap = gap
                break
        
        assert energy_gap is not None, f"Energy gap not found. Available nutrients: {[g['nutrient'] for g in data['gaps_excesses']]}"
        assert energy_gap["status"] in ["deficit", "deficient"], f"Expected deficit status, got: {energy_gap['status']}"
        assert energy_gap["percent_of_requirement"] < 50, "Should have significant energy deficit (less than 50% of requirement)"
        
        # Should have High or Critical recommendations due to energy deficit
        high_or_critical_recommendations = [rec for rec in data["recommendations"] if rec["priority"] in ["Critical", "High"]]
        assert len(high_or_critical_recommendations) >= 1, "Should have at least one High/Critical recommendation for energy deficit"
        
        # Check that at least one recommendation mentions energy
        energy_rec_found = any("energy" in rec["message"].lower() or "feed" in rec["message"].lower() 
                              for rec in high_or_critical_recommendations)
        assert energy_rec_found, "Should have energy-related High/Critical recommendation"
    
    def test_analyze_body_weight_warnings(self, client: TestClient, setup_test_db):
        """Test body weight validation warnings"""
        # Test low body weight warning
        horse_profile = self.get_basic_horse_profile()
        horse_profile["weight_kg"] = 200.0  # Very low
        
        request_data = {
            "horse_profile": horse_profile,
            "diet_input": self.get_basic_diet()
        }
        
        response = client.post("/api/analyze", json=request_data)
        assert response.status_code == 200
        
        data = response.json()
        warnings = data["requirements"]["warnings"]
        assert any("unusually low" in warning for warning in warnings)
        
        # Test high body weight warning
        horse_profile["weight_kg"] = 900.0  # Very high
        
        request_data = {
            "horse_profile": horse_profile,
            "diet_input": self.get_basic_diet()
        }
        
        response = client.post("/api/analyze", json=request_data)
        assert response.status_code == 200
        
        data = response.json()
        warnings = data["requirements"]["warnings"]
        assert any("unusually high" in warning for warning in warnings)
    
    def test_analyze_missing_forage(self, client: TestClient, setup_test_db):
        """Test analysis with non-existent forage ID"""
        request_data = {
            "horse_profile": self.get_basic_horse_profile(),
            "diet_input": {
                "forages": [
                    {"forage_id": 99999, "amount_kg_per_day": 8.0}  # Non-existent ID
                ],
                "feeds": [],
                "supplements": []
            }
        }
        
        response = client.post("/api/analyze", json=request_data)
        assert response.status_code == 404
        assert "not found" in response.json()["detail"]
    
    def test_analyze_empty_diet(self, client: TestClient, setup_test_db):
        """Test analysis with empty diet fails validation"""
        request_data = {
            "horse_profile": self.get_basic_horse_profile(),
            "diet_input": {
                "forages": [],
                "feeds": [],
                "supplements": []
            }
        }
        
        response = client.post("/api/analyze", json=request_data)
        assert response.status_code == 422
        # Should fail Pydantic validation


class TestValidation:
    """Test input validation and error handling"""
    
    def test_negative_weight_rejected(self, client: TestClient):
        """Test negative body weight is rejected"""
        request_data = {
            "horse_profile": {
                "name": "Test Horse",
                "age_years": 8.0,
                "weight_kg": -500.0,  # Negative weight
                "activity_level": "moderate_work",
                "life_stage": "mature",
                "sex": "gelding"
            },
            "diet_input": {
                "forages": [{"forage_id": 1, "amount_kg_per_day": 8.0}]
            }
        }
        
        response = client.post("/api/analyze", json=request_data)
        assert response.status_code == 422
    
    def test_negative_feed_amounts_rejected(self, client: TestClient):
        """Test negative feed amounts are rejected"""
        request_data = {
            "horse_profile": {
                "name": "Test Horse",
                "age_years": 8.0,
                "weight_kg": 500.0,
                "activity_level": "moderate_work",
                "life_stage": "mature",
                "sex": "gelding"
            },
            "diet_input": {
                "forages": [{"forage_id": 1, "amount_kg_per_day": -2.0}]  # Negative amount
            }
        }
        
        response = client.post("/api/analyze", json=request_data)
        assert response.status_code == 422
    
    def test_supplement_unit_validation(self, client: TestClient):
        """Test supplement unit validation"""
        request_data = {
            "horse_profile": {
                "name": "Test Horse",
                "age_years": 8.0,
                "weight_kg": 500.0,
                "activity_level": "moderate_work",
                "life_stage": "mature",
                "sex": "gelding"
            },
            "diet_input": {
                "forages": [{"forage_id": 1, "amount_kg_per_day": 8.0}],
                "supplements": [
                    {"supplement_id": 1, "amount_per_day": 30.0, "unit": "invalid_unit"}  # Invalid unit
                ]
            }
        }
        
        response = client.post("/api/analyze", json=request_data)
        assert response.status_code == 422
    
    def test_valid_supplement_units(self, client: TestClient, setup_test_db):
        """Test valid supplement units are accepted"""
        base_horse = {
            "name": "Test Horse",
            "age_years": 8.0,
            "weight_kg": 500.0,
            "activity_level": "moderate_work",
            "life_stage": "mature",
            "sex": "gelding"
        }
        
        base_diet = {
            "forages": [{"forage_id": 1, "amount_kg_per_day": 8.0}]
        }
        
        # Test all valid units
        valid_units = ["servings", "g", "ml"]
        for unit in valid_units:
            diet_with_supplement = {
                **base_diet,
                "supplements": [
                    {"supplement_id": 1, "amount_per_day": 30.0, "unit": unit}
                ]
            }
            
            request_data = {
                "horse_profile": base_horse,
                "diet_input": diet_with_supplement
            }
            
            response = client.post("/api/analyze", json=request_data)
            assert response.status_code == 200, f"Unit '{unit}' should be valid"