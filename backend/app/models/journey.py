"""
VoyageQuest – Journey & JourneyStop Models.
Supports multiple stops per journey linking to specific Destinations.
"""

from sqlalchemy import Column, Integer, String, ForeignKey, Text
from sqlalchemy.orm import relationship
from app.core.database import Base
from app.models.base import AuditMixin


class Journey(Base, AuditMixin):
    """A planned or completed travel route consisting of multiple destinations/stops."""
    
    __tablename__ = "journeys"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    name = Column(String, nullable=False, index=True)
    location = Column(String, nullable=False)  # Saved summary location (for React UI backward compatibility)
    date = Column(String, nullable=False)
    status = Column(String, nullable=False, default="Planned")
    image = Column(String, nullable=False, default="goa.png")
    description = Column(Text, nullable=True)
    duration = Column(String, nullable=True)
    start_date = Column(String, nullable=True)
    end_date = Column(String, nullable=True)

    # Relationship for stops
    stops = relationship(
        "JourneyStop", 
        back_populates="journey", 
        cascade="all, delete-orphan",
        order_by="JourneyStop.order"
    )


class JourneyStop(Base, AuditMixin):
    """An individual destination stop along a Journey route."""
    
    __tablename__ = "journey_stops"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    journey_id = Column(Integer, ForeignKey("journeys.id", ondelete="CASCADE"), nullable=False)
    destination_id = Column(Integer, ForeignKey("destinations.id", ondelete="CASCADE"), nullable=False)
    order = Column(Integer, nullable=False, default=0)

    journey = relationship("Journey", back_populates="stops")
    destination = relationship("Destination")
