# EquiFuel Pro

Professional equine sports nutrition management platform.

## Quickstart

1. **Clone and setup**: `git clone <repo> && cd equifuel-pro`
2. **Backend**: `cd backend && poetry install && poetry run uvicorn app.main:app --reload`
3. **Frontend**: `cd frontend && npm install && npm run dev`
4. **Access**: Backend at `http://localhost:8000`, Frontend at `http://localhost:5000`
5. **Health check**: `curl http://localhost:8000/healthz`
6. **Test backend**: `cd backend && poetry run pytest`
7. **Test frontend**: `cd frontend && npx playwright test`
8. **Docker**: `cd docker && docker-compose up`
9. **API docs**: Visit `http://localhost:8000/docs` for interactive API documentation
10. **Build frontend**: `cd frontend && npm run build` for production build

## Tech Stack

- **Backend**: FastAPI, SQLAlchemy, Pydantic, Alembic, SQLite
- **Frontend**: React, TypeScript, Vite, TailwindCSS  
- **Testing**: pytest, Playwright
- **Deployment**: Docker, Replit