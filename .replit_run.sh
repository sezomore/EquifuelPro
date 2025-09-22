#!/bin/bash
set -euo pipefail
export PORT="${PORT:-5000}"

# Start backend
cd equifuel-pro/backend
poetry run uvicorn app.main:app --host 0.0.0.0 --port 8000 &
BACK_PID=$!
cd ../..

# Start frontend (uses $PORT)
cd equifuel-pro/frontend
npm install --silent
npm run dev &
FRONT_PID=$!
cd ../..

trap "kill $BACK_PID $FRONT_PID 2>/dev/null || true" EXIT
wait -n $BACK_PID $FRONT_PID || true