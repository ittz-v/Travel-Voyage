"""Pydantic schemas for Diary Entries."""

from pydantic import BaseModel, Field
from typing import Optional


class DiaryEntryOut(BaseModel):
    """Response model for a diary entry."""

    id: int
    title: str
    location: str
    date: str
    mood: str
    preview: str
    image: str
    journey: str
    trip_id: int

    model_config = {"from_attributes": True}


class DiaryCreateRequest(BaseModel):
    """Request body for creating a diary entry."""

    title: str = Field(..., min_length=1, max_length=200)
    location: str = Field(..., min_length=1, max_length=200)
    date: str = Field(..., min_length=1)
    mood: str = Field(default="📝")
    preview: str = Field(default="", max_length=1000)
    image: str = Field(default="goa.png")
    journey: str = Field(default="")
    trip_id: int = Field(default=0)


class DiaryUpdateRequest(BaseModel):
    """Request body for updating a diary entry (all fields optional)."""

    title: Optional[str] = Field(None, min_length=1, max_length=200)
    location: Optional[str] = Field(None, min_length=1, max_length=200)
    date: Optional[str] = None
    mood: Optional[str] = None
    preview: Optional[str] = Field(None, max_length=1000)
    image: Optional[str] = None
    journey: Optional[str] = None
    trip_id: Optional[int] = None
