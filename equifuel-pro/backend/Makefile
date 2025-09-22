.PHONY: dev install test clean

# Development server
dev:
	poetry run uvicorn app.main:app --reload --host 0.0.0.0 --port 8000

# Install dependencies
install:
	poetry install

# Run tests
test:
	poetry run pytest

# Clean cache files
clean:
	find . -type d -name __pycache__ -delete
	find . -type f -name "*.pyc" -delete