"""
VoyageQuest – Magazine Repository.
"""

from sqlalchemy.orm import Session
from app.models.magazine import Magazine
from app.repositories.base_repository import BaseRepository


class MagazineRepository(BaseRepository[Magazine]):
    """Repository handling persistence for Magazines."""

    def __init__(self, db: Session):
        super().__init__(Magazine, db)
