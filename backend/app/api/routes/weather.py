"""
Weather API routes.
"""

from typing import Optional
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.services import weather_service
from app.core.response import success_response
from app.core.database import get_db

router = APIRouter(prefix="/weather", tags=["Weather"])


@router.get(
    "",
    summary="Get current weather",
    description="Returns current weather data and forecast for a destination.",
)
def get_weather(
    destination: Optional[str] = None,
    startDate: Optional[str] = None,
    endDate: Optional[str] = None,
    db: Session = Depends(get_db)
):
    weather = weather_service.get_weather(db, destination, startDate, endDate)
    return success_response(data=weather, message="Weather fetched successfully")
