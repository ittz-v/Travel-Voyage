"""
Dashboard API route.
Returns aggregated data for the home page in a single request.
"""

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.services import dashboard_service
from app.core.response import success_response
from app.core.database import get_db

router = APIRouter(prefix="/dashboard", tags=["Dashboard"])


@router.get(
    "",
    summary="Get dashboard data",
    description="Returns all data needed for the home page: companion, destinations, journeys, milestones, weather, diary, and stats.",
)
def get_dashboard(db: Session = Depends(get_db)):
    data = dashboard_service.get_dashboard_data(db)
    return success_response(data=data, message="Dashboard fetched successfully")
