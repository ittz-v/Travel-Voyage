from pydantic import BaseModel, Field
from typing import Optional
from app.schemas.base import CamelModel


class Badge(CamelModel):
    """Achievement badge."""

    id: int
    name: str
    emoji: str
    unlocked: bool


class ProfileStats(CamelModel):
    """Aggregated travel statistics."""

    countries_visited: int
    trips_completed: int
    photos_taken: int
    badges_earned: int


class ProfileOut(CamelModel):
    """Response model for user profile."""

    name: str
    avatar: str
    companion: str
    stats: ProfileStats
    badges: list[Badge]


class ProfileUpdateRequest(CamelModel):
    """Request body for updating the user profile."""

    name: Optional[str] = Field(None, min_length=1, max_length=100)
    avatar: Optional[str] = None
    companion: Optional[str] = None

