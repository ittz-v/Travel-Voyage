"""
VoyageQuest – FastAPI application entry point.

Configures CORS, registers all route modules, and mounts
global exception handlers. Run with:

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

settings = get_settings()

app = FastAPI(
    title=settings.APP_NAME,
    version=settings.APP_VERSION,
    description="AI-Powered Adventure Travel Assistant – Backend API",
    docs_url="/docs",
    redoc_url="/redoc",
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


# ── Health Check ──────────────────────────────────────────────
@app.get("/", tags=["Health"])
def health_check():
    """Root health-check endpoint."""
    return {
        "success": True,
        "message": f"{settings.APP_NAME} API v{settings.APP_VERSION} is running",
        "data": None,
    }
