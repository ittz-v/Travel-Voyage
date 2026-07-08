from pydantic import BaseModel, Field
from typing import Optional
from app.schemas.base import CamelModel


class Coordinates(CamelModel):
    """Geographic coordinates."""

    lat: float = Field(..., ge=-90, le=90, description="Latitude (-90 to 90)")
    lng: float = Field(..., ge=-180, le=180, description="Longitude (-180 to 180)")


class DestinationOut(CamelModel):
    """Response model for a destination."""

    id: int
    name: str
    country: str
    image: str
    rating: float
    price_range: str
    category: str
    description: str
    highlights: list[str]
    best_season: str = ""
    budget_category: str = ""
    coordinates: Optional[Coordinates] = None


class DestinationCreateRequest(CamelModel):
    """Request body for creating a destination."""

    name: str = Field(..., min_length=1, max_length=100)
    country: str = Field(..., min_length=1, max_length=100)
    image: str = Field(default="goa.png")
    rating: float = Field(default=4.0, ge=0, le=5)
    price_range: str = Field(default="$$")
    category: str = Field(default="Beach")
    description: str = Field(default="", max_length=500)
    highlights: list[str] = Field(default_factory=list)
    best_season: str = ""
    budget_category: str = ""
    coordinates: Optional[Coordinates] = None


class DestinationUpdateRequest(CamelModel):
    """Request body for updating a destination (all fields optional)."""

    name: Optional[str] = Field(None, min_length=1, max_length=100)
    country: Optional[str] = Field(None, min_length=1, max_length=100)
    image: Optional[str] = None
    rating: Optional[float] = Field(None, ge=0, le=5)
    price_range: Optional[str] = None
    category: Optional[str] = None
    description: Optional[str] = Field(None, max_length=500)
    highlights: Optional[list[str]] = None
    best_season: Optional[str] = None
    budget_category: Optional[str] = None
    coordinates: Optional[Coordinates] = None


