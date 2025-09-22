.PHONY: build up down logs clean

# Build all images
build:
	docker-compose build --no-cache

# Start services
up:
	docker-compose up -d

# Stop services
down:
	docker-compose down

# View logs
logs:
	docker-compose logs -f

# Clean up (stop containers, remove images, volumes)
clean:
	docker-compose down -v --rmi all --remove-orphans

# Restart services
restart: down up

# Check status
status:
	docker-compose ps