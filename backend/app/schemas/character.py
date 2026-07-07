"""Pydantic schemas for Travel Companions."""

from pydantic import BaseModel, Field
from typing import Optional


class CharacterOut(BaseModel):
    """Response model for a travel companion."""

    id: str
    name: str
    emoji: str
    description: str
    personality: str = ""
    travel_style: str = ""
    specialty: str = ""
    color: str
    bg_gradient: str

    model_config = {"from_attributes": True}


class CharacterSelectRequest(BaseModel):
    """Request body when selecting a companion."""

    character_id: str = Field(..., min_length=1, description="ID of the companion to select")


class CharacterSelectResponse(BaseModel):
    """Response after selecting a companion."""

    selected_id: str
    character: CharacterOut
