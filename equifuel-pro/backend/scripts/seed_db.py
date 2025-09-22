#!/usr/bin/env python3
"""
Database seeding script for EquiFuel Pro

Run with: python -m backend.scripts.seed_db
or from backend directory: python -m scripts.seed_db
"""

import sys
import os
import logging
from pathlib import Path

# Add the backend directory to Python path so we can import app modules
backend_dir = Path(__file__).parent.parent
sys.path.insert(0, str(backend_dir))

from app.seeds import run_seeds


def main():
    """Main entry point for database seeding"""
    
    # Set up logging
    logging.basicConfig(
        level=logging.INFO,
        format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
    )
    
    logger = logging.getLogger(__name__)
    
    try:
        logger.info("Starting EquiFuel Pro database seeding...")
        
        # Run all seeding operations
        result = run_seeds()
        
        logger.info("Database seeding completed successfully!")
        logger.info(f"Summary: {result}")
        
        print("✅ Database seeding completed successfully!")
        print(f"   📊 Forages seeded: {result['forages']}")
        print(f"   🌾 Feeds seeded: {result['feeds']}")
        print(f"   💊 Supplements seeded: {result['supplements']}")
        print(f"   🎯 Total entries: {result['total']}")
        
        return 0
        
    except Exception as e:
        logger.error(f"Database seeding failed: {str(e)}", exc_info=True)
        print(f"❌ Database seeding failed: {str(e)}")
        return 1


if __name__ == "__main__":
    exit_code = main()
    sys.exit(exit_code)