# EquiFuel Pro

Professional equine sports nutrition management platform.

## Development

### Quick Start
1. **Clone and setup**: `git clone <repo> && cd equifuel-pro`
2. **Backend setup**: `cd backend && poetry install`  
3. **Database migrations**: `cd backend && poetry run alembic upgrade head`
4. **Seed database**: `cd backend && python -m scripts.seed_db`

### Dev Servers
- **Backend**: `cd backend && make dev` (runs on port 8000)
- **Frontend**: `cd frontend && npm run dev` (runs on port 5000)
- **Alternative frontend**: `cd frontend && npm run dev:alt` (runs on port 5173)

### Health Check Panel
🟢 **Backend API**: Visit [`http://localhost:8000/api/healthz`](http://localhost:8000/api/healthz) - Should return `{"status": "healthy"}`  
🟢 **Frontend App**: Visit [`http://localhost:5000`](http://localhost:5000) - Should show EquiFuel Pro homepage  
📚 **API Docs**: Visit [`http://localhost:8000/docs`](http://localhost:8000/docs) - Interactive OpenAPI documentation

### Testing & Build
- **Test backend**: `cd backend && poetry run pytest`
- **Test frontend E2E**: `cd frontend && npm run test:e2e`
  - `npm run test:e2e:ui` - Run with Playwright UI
  - `npm run test:e2e:headed` - Run in headed mode
- **Build frontend**: `cd frontend && npm run build` for production build
- **Docker**: `cd docker && docker-compose up`

## Tech Stack

- **Backend**: FastAPI, SQLAlchemy, Pydantic, Alembic, SQLite
- **Frontend**: React, TypeScript, Vite, TailwindCSS  
- **Testing**: pytest, Playwright
- **Deployment**: Docker, Replit