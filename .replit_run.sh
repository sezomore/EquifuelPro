#!/bin/bash
set -euo pipefail

# Colors
GREEN="$(printf '\033[32m')"; YELLOW="$(printf '\033[33m')"; RESET="$(printf '\033[0m')"

# Ensure PORT is set for frontend (Replit sets it; fallback 5173)
export PORT="${PORT:-5173}"

echo "${YELLOW}Starting FastAPI backend on :8000...${RESET}"
cd equifuel-pro/backend
poetry run uvicorn app.main:app --host 0.0.0.0 --port 8000 &
BACK_PID=$!
cd ../..

# Small warm-up
sleep 2

echo "${YELLOW}Starting Vite frontend on :$PORT...${RESET}"
cd equifuel-pro/frontend
npm install --silent
npm run dev &
FRONT_PID=$!
cd ../..

echo "${GREEN}Backend pid=$BACK_PID on :8000; Frontend pid=$FRONT_PID on :$PORT${RESET}"
echo "${GREEN}Open the Replit preview (it targets the frontend on \$PORT). Backend is proxied at /api.${RESET}"

trap "kill $BACK_PID $FRONT_PID 2>/dev/null || true" EXIT
wait -n $BACK_PID $FRONT_PID || true