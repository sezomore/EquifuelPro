#!/bin/bash
set -euo pipefail

# Colors for logs
GREEN="$(printf '\033[32m')"; YELLOW="$(printf '\033[33m')"; RESET="$(printf '\033[0m')"

echo "${YELLOW}Starting backend (FastAPI) on :8000...${RESET}"
cd equifuel-pro/backend
# Prefer uvicorn installed in this environment
poetry run uvicorn app.main:app --host 0.0.0.0 --port 8000 &
BACK_PID=$!
cd ../..

# Optional: wait a few seconds for backend to warm up
sleep 2
echo "${GREEN}Backend started (pid $BACK_PID). Try GET /api/healthz once frontend is up.${RESET}"

echo "${YELLOW}Starting frontend (Vite) on :5000...${RESET}"
cd equifuel-pro/frontend
# Pass host flag explicitly; vite.config.js already allows dynamic hosts
npm run dev -- --host 0.0.0.0 --port 5000 &
FRONT_PID=$!
cd ../..

echo "${GREEN}Frontend started (pid $FRONT_PID).${RESET}"
echo "${GREEN}Open the Replit webview URL for the frontend. Backend is at /api/healthz on port 8000.${RESET}"

# Keep both processes alive; kill both on exit
trap "kill $BACK_PID $FRONT_PID 2>/dev/null || true" EXIT
wait -n $BACK_PID $FRONT_PID || true