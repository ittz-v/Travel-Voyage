"""Pydantic schemas for Weather data."""

from pydantic import BaseModel


class ForecastDay(BaseModel):
    """Single day in the forecast."""

    day: str
    high: int
    low: int
    condition: str
    icon: str


class WeatherOut(BaseModel):
    """Response model for current weather + forecast."""

    temperature: int
    condition: str
    humidity: int
    wind_speed: int
    icon: str
    location: str
    forecast: list[ForecastDay]

    model_config = {"from_attributes": True}
