from fastapi import APIRouter, status, Depends, HTTPException
from sqlalchemy.orm import Session
from app.schemas.magazine import MagazineCreateRequest
from app.services import magazine_service
from app.core.response import success_response
from app.core.database import get_db

router = APIRouter(prefix="/magazines", tags=["Magazines"])


@router.get(
    "",
    summary="List all magazines",
    description="Returns every travel magazine with templates and status.",
)
def list_magazines(db: Session = Depends(get_db)):
    magazines = magazine_service.get_all_magazines(db)
    return success_response(data=magazines, message="Magazines fetched successfully")


@router.post(
    "",
    summary="Create a magazine draft",
    description="Creates a new magazine draft. PDF generation will be available in a future milestone.",
    status_code=status.HTTP_201_CREATED,
)
def create_magazine(body: MagazineCreateRequest, db: Session = Depends(get_db)):
    magazine = magazine_service.create_magazine(db, body.model_dump())
    return success_response(data=magazine, message="Magazine created successfully")


@router.put(
    "/{magazine_id}",
    summary="Update a magazine",
    description="Updates a magazine draft.",
)
def update_magazine(magazine_id: int, body: MagazineCreateRequest, db: Session = Depends(get_db)):
    magazine = magazine_service.update_magazine(db, magazine_id, body.model_dump())
    if magazine is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Magazine with ID {magazine_id} not found",
        )
    return success_response(data=magazine, message="Magazine updated successfully")


@router.delete(
    "/{magazine_id}",
    summary="Delete a magazine",
    description="Deletes a magazine draft.",
)
def delete_magazine(magazine_id: int, db: Session = Depends(get_db)):
    deleted = magazine_service.delete_magazine(db, magazine_id)
    if not deleted:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Magazine with ID {magazine_id} not found",
        )
    return success_response(message="Magazine deleted successfully")
