"""Pydantic schemas for User Profile."""

from pydantic import BaseModel, Field
from typing import Optional


class Badge(BaseModel):
    """Achievement badge."""

    id: int
    name: str
    emoji: str
    unlocked: bool


class ProfileStats(BaseModel):
    """Aggregated travel statistics."""

    countries_visited: int
    trips_completed: int
    photos_taken: int
    badges_earned: int


class ProfileOut(BaseModel):
    """Response model for user profile."""

    name: str
    avatar: str
    companion: str
    stats: ProfileStats
    badges: list[Badge]

    model_config = {"from_attributes": True}


class ProfileUpdateRequest(BaseModel):
    """Request body for updating the user profile."""

    name: Optional[str] = Field(None, min_length=1, max_length=100)
    avatar: Optional[str] = None
    companion: Optional[str] = None
