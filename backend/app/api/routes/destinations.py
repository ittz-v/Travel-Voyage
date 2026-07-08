"""
Destination API routes.
"""

from fastapi import APIRouter, HTTPException, status, Depends
from sqlalchemy.orm import Session
from app.schemas.destination import DestinationCreateRequest, DestinationUpdateRequest
from app.services import destination_service
from app.core.response import success_response
from app.core.database import get_db

router = APIRouter(prefix="/destinations", tags=["Destinations"])


from typing import Optional

@router.get(
    "",
    summary="List all destinations",
    description="Returns every destination with details, ratings, and highlights.",
)
def list_destinations(
    category: Optional[str] = None,
    query: Optional[str] = None,
    db: Session = Depends(get_db)
):
    destinations = destination_service.get_all_destinations(db, category=category, query=query)
    return success_response(data=destinations, message="Destinations fetched successfully")



@router.get(
    "/{destination_id}",
    summary="Get a destination by ID",
    description="Returns a single destination's full details.",
)
def get_destination(destination_id: int, db: Session = Depends(get_db)):
    dest = destination_service.get_destination_by_id(db, destination_id)
    if dest is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Destination with ID {destination_id} not found",
        )
    return success_response(data=dest, message="Destination fetched successfully")


@router.post(
    "",
    summary="Create a new destination",
    description="Adds a new destination and returns it with an assigned ID.",
    status_code=status.HTTP_201_CREATED,
)
def create_destination(body: DestinationCreateRequest, db: Session = Depends(get_db)):
    dest = destination_service.create_destination(db, body.model_dump())
    return success_response(data=dest, message="Destination created successfully")


@router.put(
    "/{destination_id}",
    summary="Update a destination",
    description="Partially updates a destination's fields.",
)
def update_destination(destination_id: int, body: DestinationUpdateRequest, db: Session = Depends(get_db)):
    dest = destination_service.update_destination(
        db, destination_id, body.model_dump(exclude_unset=True)
    )
    if dest is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Destination with ID {destination_id} not found",
        )
    return success_response(data=dest, message="Destination updated successfully")


@router.delete(
    "/{destination_id}",
    summary="Delete a destination",
    description="Permanently removes a destination.",
)
def delete_destination(destination_id: int, db: Session = Depends(get_db)):
    deleted = destination_service.delete_destination(db, destination_id)
    if not deleted:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Destination with ID {destination_id} not found",
        )
    return success_response(message="Destination deleted successfully")
