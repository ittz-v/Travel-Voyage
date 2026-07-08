"""
VoyageQuest – Destination Model.
"""

from sqlalchemy import Column, Integer, String, Float, Text
from app.core.database import Base
from app.models.base import AuditMixin


class Destination(Base, AuditMixin):
    """Available destinations with adventure parameters and geographical coordinates."""
    
    __tablename__ = "destinations"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    name = Column(String, nullable=False, index=True)
    country = Column(String, nullable=False)
    image = Column(String, nullable=False, default="goa.png")
    rating = Column(Float, nullable=False, default=4.0)
    price_range = Column(String, nullable=False, default="$$")
    category = Column(String, nullable=False, default="Beach")
    description = Column(Text, nullable=True)
    highlights_raw = Column(Text, nullable=True, name="highlights")  # Column maps to 'highlights' in DB
    best_season = Column(String, nullable=True)
    budget_category = Column(String, nullable=True)
    lat = Column(Float, nullable=True)
    lng = Column(Float, nullable=True)

    @property
    def highlights(self) -> list[str]:
        """Convert comma-separated DB highlights into a list of strings for Pydantic serialization."""
        if not self.highlights_raw:
            return []
        return [h.strip() for h in self.highlights_raw.split(",") if h.strip()]

    @highlights.setter
    def highlights(self, value) -> None:
        """Serialize list of highlights into comma-separated string for DB storage."""
        if isinstance(value, list):
            self.highlights_raw = ",".join(str(item) for item in value)
        elif isinstance(value, str):
            self.highlights_raw = value
        else:
            self.highlights_raw = ""

    @property
    def coordinates(self) -> dict:
        """Synthesize lat and lng into a coordinates dict for Pydantic serialization."""
        if self.lat is not None and self.lng is not None:
            return {"lat": self.lat, "lng": self.lng}
        return None

    @coordinates.setter
    def coordinates(self, value) -> None:
        """Parse coordinates dict/object into separate lat and lng database columns."""
        if isinstance(value, dict):
            self.lat = value.get("lat")
            self.lng = value.get("lng")
        elif hasattr(value, "lat") and hasattr(value, "lng"):
            self.lat = value.lat
            self.lng = value.lng
        else:
            self.lat = None
            self.lng = None
