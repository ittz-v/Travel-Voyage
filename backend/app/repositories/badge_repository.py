"""
VoyageQuest – Badge Repository.
"""

from typing import List
from sqlalchemy.orm import Session
from app.models.badge import Badge
from app.repositories.base_repository import BaseRepository


class BadgeRepository(BaseRepository[Badge]):
    """Repository handling persistence for Badges."""

    def __init__(self, db: Session):
        super().__init__(Badge, db)

    def get_unlocked(self) -> List[Badge]:
        """Fetch all badges that have been unlocked."""
        return self.db.query(Badge).filter(Badge.unlocked == True).all()
