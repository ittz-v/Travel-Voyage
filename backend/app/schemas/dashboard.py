"""Pydantic schemas for Dashboard (aggregated home page data)."""

from pydantic import BaseModel
from typing import Any, Optional

from app.schemas.character import CharacterOut
from app.schemas.destination import DestinationOut
from app.schemas.journey import JourneyOut, MilestoneOut
from app.schemas.weather import WeatherOut
from app.schemas.diary import DiaryEntryOut


class DashboardOut(BaseModel):
    """Aggregated response for the home/dashboard page."""

    selected_companion: Optional[CharacterOut] = None
    featured_destinations: list[DestinationOut] = []
    recent_journeys: list[JourneyOut] = []
    milestones: list[MilestoneOut] = []
    weather: Optional[WeatherOut] = None
    recent_diary_entries: list[DiaryEntryOut] = []
    stats: dict = {}

    model_config = {"from_attributes": True}
