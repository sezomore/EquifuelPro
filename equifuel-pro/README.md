# EquiFuel Pro

Professional equine sports nutrition management platform.

## Quickstart

1. **Clone and setup**: `git clone <repo> && cd equifuel-pro`
2. **Backend setup**: `cd backend && poetry install`
3. **Database migrations**: `cd backend && poetry run alembic upgrade head`
4. **Seed database**: `cd backend && python -m scripts.seed_db`
5. **Start backend**: `cd backend && poetry run uvicorn app.main:app --reload`
6. **Start frontend**: `cd frontend && npm install && npm run dev`
7. **Access**: Backend at `http://localhost:8000`, Frontend at `http://localhost:5000`
8. **Health check**: `curl http://localhost:8000/healthz`
9. **Test backend**: `cd backend && poetry run pytest`
10. **Test frontend**: `cd frontend && npm run test:e2e`
11. **Docker**: `cd docker && docker-compose up`
12. **API docs**: Visit `http://localhost:8000/docs` for interactive API documentation
13. **Build frontend**: `cd frontend && npm run build` for production build
14. **E2E Testing**: 
    - `cd frontend && npm run test:e2e` - Run headless tests
    - `cd frontend && npm run test:e2e:ui` - Run with Playwright UI
    - `cd frontend && npm run test:e2e:headed` - Run in headed mode

## Tech Stack

- **Backend**: FastAPI, SQLAlchemy, Pydantic, Alembic, SQLite
- **Frontend**: React, TypeScript, Vite, TailwindCSS  
- **Testing**: pytest, Playwright
- **Deployment**: Docker, Replit