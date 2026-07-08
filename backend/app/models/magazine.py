"""
VoyageQuest – Magazine Model.
"""

from sqlalchemy import Column, Integer, String, Text
from app.core.database import Base
from app.models.base import AuditMixin


class Magazine(Base, AuditMixin):
    """Auto-generated travel magazines showcasing journey details."""
    
    __tablename__ = "magazines"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    title = Column(String, nullable=False)
    subtitle = Column(String, nullable=True)
    cover_image = Column(String, nullable=False, default="goa.png")
    pages = Column(Integer, nullable=False, default=8)
    date = Column(String, nullable=False)
    journey = Column(String, nullable=False)
    status = Column(String, nullable=False, default="draft")  # published, draft
    template = Column(String, nullable=False, default="travel-classic")
