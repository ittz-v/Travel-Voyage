"""
Journey API routes + Adventure Map milestones.
"""

from fastapi import APIRouter, HTTPException, status
from app.schemas.journey import JourneyCreateRequest, JourneyUpdateRequest
from app.services import journey_service
from app.core.response import success_response

router = APIRouter(prefix="/journeys", tags=["Journeys"])


@router.get(
    "",
    summary="List all journeys",
    description="Returns every journey with status, dates, and cover image.",
)
def list_journeys():
    journeys = journey_service.get_all_journeys()
    return success_response(data=journeys, message="Journeys fetched successfully")


@router.get(
    "/map",
    summary="Get adventure map milestones",
    description="Returns the array of milestones for the gamified adventure map.",
)
def get_journey_map():
    milestones = journey_service.get_all_milestones()
    return success_response(data=milestones, message="Journey map fetched successfully")


@router.get(
    "/{journey_id}",
    summary="Get a journey by ID",
    description="Returns a single journey's full details.",
)
def get_journey(journey_id: int):
    journey = journey_service.get_journey_by_id(journey_id)
    if journey is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Journey with ID {journey_id} not found",
        )
    return success_response(data=journey, message="Journey fetched successfully")


@router.post(
    "",
    summary="Create a new journey",
    description="Creates a new journey and returns it with an assigned ID.",
    status_code=status.HTTP_201_CREATED,
)
def create_journey(body: JourneyCreateRequest):
    journey = journey_service.create_journey(body.model_dump())
    return success_response(data=journey, message="Journey created successfully")


@router.put(
    "/{journey_id}",
    summary="Update a journey",
    description="Partially updates a journey's fields.",
)
def update_journey(journey_id: int, body: JourneyUpdateRequest):
    journey = journey_service.update_journey(
        journey_id, body.model_dump(exclude_unset=True)
    )
    if journey is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Journey with ID {journey_id} not found",
        )
    return success_response(data=journey, message="Journey updated successfully")


@router.delete(
    "/{journey_id}",
    summary="Delete a journey",
    description="Permanently removes a journey.",
)
def delete_journey(journey_id: int):
    deleted = journey_service.delete_journey(journey_id)
    if not deleted:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Journey with ID {journey_id} not found",
        )
    return success_response(message="Journey deleted successfully")
