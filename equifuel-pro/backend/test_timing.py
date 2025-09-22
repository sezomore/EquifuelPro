"""
Test for feeding schedule timing checks
"""

from app.engine import check_timing
from app.schemas import DietInput, FeedItem
from app.schemas_schedule import Schedule, MealSlot

def test_timing_warning_when_work_after_grain():
    """Test that a warning is generated when work occurs within 4 hours after grain feeding"""
    
    # Create a diet with grain feed
    feed_with_grain = FeedItem(
        name="Oats",
        type="concentrate", 
        amount_kg_asfed_per_day=2.0,
        starch_percent=45.0,
        dm_percent=90.0
    )
    
    diet = DietInput(
        forages=[],
        feeds=[feed_with_grain],
        supplements=[]
    )
    
    # Create schedule with grain meal at 12:30 and work at 14:00 (1.5h later)
    schedule = Schedule(
        meals=[
            MealSlot(time_24h="06:30", label="AM"),
            MealSlot(time_24h="12:30", label="Lunch"),  # Grain meal
            MealSlot(time_24h="18:30", label="PM"),
        ],
        work_blocks=["14:00"],  # Work 1.5 hours after grain meal
        timezone="UTC"
    )
    
    # Check timing
    warnings = check_timing(diet, schedule, 500.0)
    
    # Should have warning
    assert len(warnings) == 1
    assert "14:00" in warnings[0]
    assert "1.5h" in warnings[0]
    assert "grain" in warnings[0]

def test_no_warning_when_work_after_safe_time():
    """Test that no warning is generated when work occurs >4 hours after grain feeding"""
    
    # Create a diet with grain feed
    feed_with_grain = FeedItem(
        name="Oats",
        type="concentrate",
        amount_kg_asfed_per_day=2.0,
        starch_percent=45.0,
        dm_percent=90.0
    )
    
    diet = DietInput(
        forages=[],
        feeds=[feed_with_grain],
        supplements=[]
    )
    
    # Create schedule with only grain meal at 06:30 and work at 14:00 (7.5h later)
    schedule = Schedule(
        meals=[
            MealSlot(time_24h="06:30", label="AM"),  # Only grain meal
        ],
        work_blocks=["14:00"],  # Work 7.5 hours after grain meal
        timezone="UTC"
    )
    
    # Check timing
    warnings = check_timing(diet, schedule, 500.0)
    
    # Should have no warnings (>4h safe interval)
    assert len(warnings) == 0

def test_no_warning_when_no_grain_feeds():
    """Test that no warning is generated when diet contains no grain feeds"""
    
    # Create a diet with only forage
    forage_only = FeedItem(
        name="Timothy Hay",
        type="forage",
        amount_kg_asfed_per_day=8.0,
        starch_percent=0.0,
        dm_percent=90.0
    )
    
    diet = DietInput(
        forages=[],
        feeds=[forage_only],
        supplements=[]
    )
    
    # Create schedule with work shortly after meal
    schedule = Schedule(
        meals=[
            MealSlot(time_24h="12:30", label="Lunch"),
        ],
        work_blocks=["14:00"],  # Work 1.5 hours after forage meal
        timezone="UTC"
    )
    
    # Check timing
    warnings = check_timing(diet, schedule, 500.0)
    
    # Should have no warnings (forage is safe to feed before work)
    assert len(warnings) == 0

def test_no_warning_when_no_schedule():
    """Test that no warning is generated when no schedule is provided"""
    
    # Create a diet with grain feed
    feed_with_grain = FeedItem(
        name="Oats",
        type="concentrate",
        amount_kg_asfed_per_day=2.0,
        starch_percent=45.0,
        dm_percent=90.0
    )
    
    diet = DietInput(
        forages=[],
        feeds=[feed_with_grain],
        supplements=[]
    )
    
    # Check timing with no schedule
    warnings = check_timing(diet, None, 500.0)
    
    # Should have no warnings
    assert len(warnings) == 0

if __name__ == "__main__":
    test_timing_warning_when_work_after_grain()
    test_no_warning_when_work_after_safe_time()
    test_no_warning_when_no_grain_feeds()
    test_no_warning_when_no_schedule()
    print("All timing tests passed!")