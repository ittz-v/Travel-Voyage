from pydantic import BaseModel, Field
from typing import Optional
from app.schemas.base import CamelModel


class MagazineOut(CamelModel):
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


class MagazineCreateRequest(CamelModel):
    """Request body for creating a magazine."""

    title: str = Field(..., min_length=1, max_length=200)
    subtitle: str = Field(default="", max_length=200)
    cover_image: str = Field(default="goa.png")
    pages: int = Field(default=8, ge=1)
    date: str = Field(default="")
    journey: str = Field(default="")
    template: str = Field(default="travel-classic")

