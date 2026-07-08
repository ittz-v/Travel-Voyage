"""
Business logic for Travel Companions.
"""

from typing import List, Optional
from sqlalchemy.orm import Session
from app.models.companion import Companion
from app.repositories.companion_repository import CompanionRepository, MilestoneRepository
from app.repositories.user_repository import ProfileRepository


def get_all_characters(db: Session) -> List[Companion]:
    """Return all available travel companions."""
    repo = CompanionRepository(db)
    return repo.get_all()


def get_character_by_id(db: Session, character_id: str) -> Optional[Companion]:
    """Return a single companion by ID, or None if not found."""
    repo = CompanionRepository(db)
    return repo.get_by_id(character_id)


def select_character(db: Session, character_id: str) -> Optional[Companion]:
    """
    Set the active companion. Returns the companion dict if found,
    or None if the ID is invalid.
    """
    companion = get_character_by_id(db, character_id)
    if companion is None:
        return None
        
    # Update active profile (user_id=1 is our default user/profile)
    profile_repo = ProfileRepository(db)
    profile = profile_repo.get_by_user_id(1)
    if profile:
        profile.companion_id = character_id
        db.add(profile)
        db.commit()
        db.refresh(profile)
        
    return companion


def get_selected_character_id(db: Session) -> str:
    """Return the ID of the currently selected companion."""
    profile_repo = ProfileRepository(db)
    profile = profile_repo.get_by_user_id(1)
    return profile.companion_id if profile else "explorer"
