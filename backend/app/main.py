"""
VoyageQuest – FastAPI application entry point.

Configures CORS, registers all route modules, mounts
global exception handlers, and seeds the database on startup.
Run with:

    uvicorn app.main:app --reload
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import get_settings
from app.utils.exceptions import register_exception_handlers

from app.api.routes import (
    characters,
    journeys,
    destinations,
    diary,
    magazines,
    weather,
    explore,
    profile,
    dashboard,
)

from contextlib import asynccontextmanager

settings = get_settings()


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Trigger DB creation (in debug mode) and seed initial data on startup."""
    from app.core.database import engine, SessionLocal
    from app.models import Base
    from app.core.seeding import seed_database
    from sqlalchemy import text, inspect
    
    if settings.DEBUG:
        # In development, ensure tables are created
        Base.metadata.create_all(bind=engine)
        
        # Check and migrate columns dynamically for SQLite compatibility
        try:
            with engine.connect() as conn:
                inspector = inspect(engine)
                columns = [c["name"] for c in inspector.get_columns("journeys")]
                if "start_date" not in columns:
                    conn.execute(text("ALTER TABLE journeys ADD COLUMN start_date VARCHAR"))
                if "end_date" not in columns:
                    conn.execute(text("ALTER TABLE journeys ADD COLUMN end_date VARCHAR"))
                conn.commit()
        except Exception as e:
            print(f"[Startup Database Migration Warning] {e}")
        
    import sys
    if "pytest" not in sys.modules:
        db = SessionLocal()
        try:
            seed_database(db)
        finally:
            db.close()
    yield


app = FastAPI(
    title=settings.APP_NAME,
    version=settings.APP_VERSION,
    description="AI-Powered Adventure Travel Assistant – Backend API",
    docs_url="/docs",
    redoc_url="/redoc",
    lifespan=lifespan,
)

# ── CORS ──────────────────────────────────────────────────────
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ── Exception Handlers ────────────────────────────────────────
register_exception_handlers(app)

# ── Route Registration ────────────────────────────────────────
api_prefix = settings.API_PREFIX

app.include_router(characters.router, prefix=api_prefix)
app.include_router(journeys.router, prefix=api_prefix)
app.include_router(destinations.router, prefix=api_prefix)
app.include_router(diary.router, prefix=api_prefix)
app.include_router(magazines.router, prefix=api_prefix)
app.include_router(weather.router, prefix=api_prefix)
app.include_router(explore.router, prefix=api_prefix)
app.include_router(profile.router, prefix=api_prefix)
app.include_router(dashboard.router, prefix=api_prefix)


# ── Database Initialization & Seeding on Startup ─────────────
# Handled via lifespan context manager


# ── Health Check ──────────────────────────────────────────────
@app.get("/", tags=["Health"])
def health_check():
    """Root health-check endpoint."""
    return {
        "success": True,
        "message": f"{settings.APP_NAME} API v{settings.APP_VERSION} is running",
        "data": None,
    }
