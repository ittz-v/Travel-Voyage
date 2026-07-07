"""
Dashboard API route.
Returns aggregated data for the home page in a single request.
"""

from fastapi import APIRouter
from app.services import dashboard_service
from app.core.response import success_response

router = APIRouter(prefix="/dashboard", tags=["Dashboard"])


@router.get(
    "",
    summary="Get dashboard data",
    description="Returns all data needed for the home page: companion, destinations, journeys, milestones, weather, diary, and stats.",
)
def get_dashboard():
    data = dashboard_service.get_dashboard()
    return success_response(data=data, message="Dashboard fetched successfully")
