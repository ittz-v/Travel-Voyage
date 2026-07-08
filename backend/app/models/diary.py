"""
VoyageQuest – Diary Entry Model.
"""

from sqlalchemy import Column, Integer, String, ForeignKey, Text
from sqlalchemy.orm import relationship
from app.core.database import Base
from app.models.base import AuditMixin


class DiaryEntry(Base, AuditMixin):
    """Personal travel journal entry recording memories, moods, and photos."""
    
    __tablename__ = "diary_entries"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    title = Column(String, nullable=False, index=True)
    location = Column(String, nullable=False)
    date = Column(String, nullable=False)
    mood = Column(String, nullable=False, default="📝")
    preview = Column(Text, nullable=True)
    image = Column(String, nullable=False, default="goa.png")
    journey = Column(String, nullable=False)  # Summary name of journey
    trip_id = Column(Integer, ForeignKey("journeys.id", ondelete="CASCADE"), nullable=True)

    trip = relationship("Journey")
