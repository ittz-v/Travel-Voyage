"""
Character / Travel Companion API routes.
"""

from fastapi import APIRouter, HTTPException, status, Depends
from sqlalchemy.orm import Session
from app.schemas.character import CharacterOut, CharacterSelectRequest, CharacterSelectResponse
from app.services import character_service
from app.core.response import success_response
from app.core.database import get_db

router = APIRouter(prefix="/characters", tags=["Characters"])


@router.get(
    "",
    summary="List all travel companions",
    description="Returns every available travel companion with personality details.",
)
def list_characters(db: Session = Depends(get_db)):
    characters = character_service.get_all_characters(db)
    return success_response(data=characters, message="Characters fetched successfully")


@router.get(
    "/selected",
    summary="Get the currently selected companion",
    description="Returns the ID of the currently active travel companion.",
)
def get_selected(db: Session = Depends(get_db)):
    selected_id = character_service.get_selected_character_id(db)
    companion = character_service.get_character_by_id(db, selected_id)
    return success_response(
        data={"selected_id": selected_id, "character": companion},
        message="Selected companion fetched successfully",
    )


@router.get(
    "/{character_id}",
    summary="Get a companion by ID",
    description="Returns a single travel companion's details.",
)
def get_character(character_id: str, db: Session = Depends(get_db)):
    companion = character_service.get_character_by_id(db, character_id)
    if companion is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Character '{character_id}' not found",
        )
    return success_response(data=companion, message="Character fetched successfully")


@router.post(
    "/select",
    summary="Select a travel companion",
    description="Sets the active companion for the user session.",
    status_code=status.HTTP_200_OK,
)
def select_character(body: CharacterSelectRequest, db: Session = Depends(get_db)):
    companion = character_service.select_character(db, body.character_id)
    if companion is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Character '{body.character_id}' not found",
        )
    return success_response(
        data={"selected_id": body.character_id, "character": companion},
        message="Companion selected successfully",
    )
