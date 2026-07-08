from pydantic import BaseModel, Field
from typing import Optional
from app.schemas.base import CamelModel


class JourneyOut(CamelModel):
    """Response model for a journey."""

    id: int
    name: str
    location: str
    date: str
    status: str
    image: str
    description: str
    duration: str
    start_date: Optional[str] = None
    end_date: Optional[str] = None


class JourneyCreateRequest(CamelModel):
    """Request body for creating a new journey."""

    name: str = Field(..., min_length=1, max_length=100, description="Journey name")
    location: str = Field(..., min_length=1, max_length=100, description="Destination location")
    date: str = Field(..., min_length=1, description="Travel date")
    status: str = Field(default="Planned", description="Journey status")
    image: str = Field(default="goa.png", description="Cover image filename")
    description: str = Field(default="", max_length=500, description="Journey description")
    duration: str = Field(default="", description="Trip duration")
    start_date: Optional[str] = None
    end_date: Optional[str] = None


class JourneyUpdateRequest(CamelModel):
    """Request body for updating a journey (all fields optional)."""

    name: Optional[str] = Field(None, min_length=1, max_length=100)
    location: Optional[str] = Field(None, min_length=1, max_length=100)
    date: Optional[str] = None
    status: Optional[str] = None
    image: Optional[str] = None
    description: Optional[str] = Field(None, max_length=500)
    duration: Optional[str] = None
    start_date: Optional[str] = None
    end_date: Optional[str] = None


class MilestoneOut(CamelModel):
    """Response model for an adventure map milestone."""

    id: int
    trip_number: int
    name: str
    status: str
    stars: int
    x: float
    y: float

