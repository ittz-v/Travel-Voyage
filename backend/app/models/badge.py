"""
VoyageQuest – Badge Model.
"""

from sqlalchemy import Column, Integer, String, Boolean
from app.core.database import Base
from app.models.base import AuditMixin


class Badge(Base, AuditMixin):
    """Gamified achievements and badges earned by the voyager."""
    
    __tablename__ = "badges"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    name = Column(String, nullable=False)
    emoji = Column(String, nullable=False)
    unlocked = Column(Boolean, nullable=False, default=False)
