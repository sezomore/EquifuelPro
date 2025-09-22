#!/bin/bash
set -e

# Check if database file exists and is non-empty
DB_FILE="./app/database.db"

if [ ! -f "$DB_FILE" ] || [ ! -s "$DB_FILE" ]; then
    echo "Database not found or empty. Running migrations and seeding..."
    
    # Run migrations
    alembic upgrade head
    
    # Seed database
    python -m scripts.seed_db
    
    echo "Database setup complete."
else
    echo "Database exists. Skipping seed step."
fi

# Execute the main command
exec "$@"