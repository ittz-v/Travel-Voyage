"""
Magazine API routes.
"""

from fastapi import APIRouter, status
from app.schemas.magazine import MagazineCreateRequest
from app.services import magazine_service
from app.core.response import success_response

router = APIRouter(prefix="/magazines", tags=["Magazines"])


@router.get(
    "",
    summary="List all magazines",
    description="Returns every travel magazine with templates and status.",
)
def list_magazines():
    magazines = magazine_service.get_all_magazines()
    return success_response(data=magazines, message="Magazines fetched successfully")


@router.post(
    "",
    summary="Create a magazine draft",
    description="Creates a new magazine draft. PDF generation will be available in a future milestone.",
    status_code=status.HTTP_201_CREATED,
)
def create_magazine(body: MagazineCreateRequest):
    magazine = magazine_service.create_magazine(body.model_dump())
    return success_response(data=magazine, message="Magazine created successfully")
