"""Pydantic schemas for Travel Companions."""

from pydantic import BaseModel, Field
from app.schemas.base import CamelModel


class CharacterOut(CamelModel):
    """Response model for a companion character."""

    id: str
    name: str
    emoji: str
    description: str
    personality: str
    travel_style: str
    specialty: str
    color: str
    bg_gradient: str


class CharacterSelectRequest(BaseModel):
    """Request body for selecting active companion."""

    character_id: str = Field(..., min_length=1, description="Companion character ID to select")



class CharacterSelectResponse(BaseModel):
    """Response returned after changing character."""

    selected_id: str
    character: CharacterOut
