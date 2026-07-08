"""
VoyageQuest – Models Registry.
Consolidates all database models to make metadata registration simple for Alembic and SQLAlchemy.
"""

from app.core.database import Base
from app.models.base import AuditMixin
from app.models.user import User, Profile
from app.models.companion import Companion, Milestone
from app.models.journey import Journey, JourneyStop
from app.models.destination import Destination
from app.models.diary import DiaryEntry
from app.models.magazine import Magazine
from app.models.badge import Badge

# Exposed for clean imports across services/repositories
__all__ = [
    "Base",
    "AuditMixin",
    "User",
    "Profile",
    "Companion",
    "Milestone",
    "Journey",
    "JourneyStop",
    "Destination",
    "DiaryEntry",
    "Magazine",
    "Badge",
]
