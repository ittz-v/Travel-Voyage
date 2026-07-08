"""
Diary API routes.
"""

from fastapi import APIRouter, HTTPException, status, Depends
from sqlalchemy.orm import Session
from app.schemas.diary import DiaryCreateRequest, DiaryUpdateRequest
from app.services import diary_service
from app.core.response import success_response
from app.core.database import get_db

router = APIRouter(prefix="/diary", tags=["Diary"])


from typing import Optional

@router.get(
    "",
    summary="List all diary entries",
    description="Returns every travel diary entry.",
)
def list_entries(
    query: Optional[str] = None,
    db: Session = Depends(get_db)
):
    entries = diary_service.get_all_entries(db, query=query)
    return success_response(data=entries, message="Diary entries fetched successfully")



@router.get(
    "/{entry_id}",
    summary="Get a diary entry by ID",
    description="Returns a single diary entry's details.",
)
def get_entry(entry_id: int, db: Session = Depends(get_db)):
    entry = diary_service.get_entry_by_id(db, entry_id)
    if entry is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Diary entry with ID {entry_id} not found",
        )
    return success_response(data=entry, message="Diary entry fetched successfully")


@router.post(
    "",
    summary="Create a new diary entry",
    description="Creates a new diary entry and returns it.",
    status_code=status.HTTP_201_CREATED,
)
def create_entry(body: DiaryCreateRequest, db: Session = Depends(get_db)):
    entry = diary_service.create_entry(db, body.model_dump())
    return success_response(data=entry, message="Diary entry created successfully")


@router.put(
    "/{entry_id}",
    summary="Update a diary entry",
    description="Partially updates a diary entry.",
)
def update_entry(entry_id: int, body: DiaryUpdateRequest, db: Session = Depends(get_db)):
    entry = diary_service.update_entry(
        db, entry_id, body.model_dump(exclude_unset=True)
    )
    if entry is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Diary entry with ID {entry_id} not found",
        )
    return success_response(data=entry, message="Diary entry updated successfully")


@router.delete(
    "/{entry_id}",
    summary="Delete a diary entry",
    description="Permanently removes a diary entry.",
)
def delete_entry(entry_id: int, db: Session = Depends(get_db)):
    deleted = diary_service.delete_entry(db, entry_id)
    if not deleted:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Diary entry with ID {entry_id} not found",
        )
    return success_response(message="Diary entry deleted successfully")
