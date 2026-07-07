"""Pydantic schemas for Magazines."""

from pydantic import BaseModel, Field
from typing import Optional


class MagazineOut(BaseModel):
    """Response model for a magazine."""

    id: int
    title: str
    subtitle: str
    cover_image: str
    pages: int
    date: str
    journey: str
    status: str
    template: str

    model_config = {"from_attributes": True}


class MagazineCreateRequest(BaseModel):
    """Request body for creating a magazine."""

    title: str = Field(..., min_length=1, max_length=200)
    subtitle: str = Field(default="", max_length=200)
    cover_image: str = Field(default="goa.png")
    pages: int = Field(default=8, ge=1)
    date: str = Field(default="")
    journey: str = Field(default="")
    template: str = Field(default="travel-classic")
