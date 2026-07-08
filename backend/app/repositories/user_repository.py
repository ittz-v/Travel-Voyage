"""
VoyageQuest – User & Profile Repository.
"""

from typing import Optional
from sqlalchemy.orm import Session
from app.models.user import User, Profile
from app.repositories.base_repository import BaseRepository


class UserRepository(BaseRepository[User]):
    """Repository handling persistence for Users."""

    def __init__(self, db: Session):
        super().__init__(User, db)


class ProfileRepository(BaseRepository[Profile]):
    """Repository handling persistence for Profiles."""

    def __init__(self, db: Session):
        super().__init__(Profile, db)

    def get_by_user_id(self, user_id: int) -> Optional[Profile]:
        """Fetch profile for a specific user ID."""
        return self.db.query(Profile).filter(Profile.user_id == user_id).first()
