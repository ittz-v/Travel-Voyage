"""
Weather API routes.
Returns mock weather data. Real APIs will be integrated in a future milestone.
"""

from fastapi import APIRouter
from app.services import weather_service
from app.core.response import success_response

router = APIRouter(prefix="/weather", tags=["Weather"])


@router.get(
    "",
    summary="Get current weather",
    description="Returns mock weather data including temperature, conditions, and a 5-day forecast.",
)
def get_weather():
    weather = weather_service.get_weather()
    return success_response(data=weather, message="Weather fetched successfully")
