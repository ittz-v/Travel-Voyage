"""
VoyageQuest – Companion & Milestone Models.
"""

from sqlalchemy import Column, Integer, String, Float
from app.core.database import Base
from app.models.base import AuditMixin


class Companion(Base, AuditMixin):
    """Travel companion characters available for selection."""
    
    __tablename__ = "companions"

    id = Column(String, primary_key=True, index=True)
    name = Column(String, nullable=False)
    emoji = Column(String, nullable=False)
    description = Column(String, nullable=False)
    personality = Column(String, nullable=False)
    travel_style = Column(String, nullable=False)
    specialty = Column(String, nullable=False)
    color = Column(String, nullable=False)
    bg_gradient = Column(String, nullable=False)


class Milestone(Base, AuditMixin):
    """Gamified milestones on the interactive adventure map."""
    
    __tablename__ = "milestones"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    trip_number = Column(Integer, nullable=False)
    name = Column(String, nullable=False)
    status = Column(String, nullable=False, default="locked")  # unlocked, locked, active
    stars = Column(Integer, nullable=False, default=0)
    x = Column(Float, nullable=False)
    y = Column(Float, nullable=False)
