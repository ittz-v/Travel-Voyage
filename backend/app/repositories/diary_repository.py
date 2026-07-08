"""
VoyageQuest – Diary Repository.
"""

from typing import List, Optional
from sqlalchemy.orm import Session
from app.models.diary import DiaryEntry
from app.repositories.base_repository import BaseRepository


class DiaryRepository(BaseRepository[DiaryEntry]):
    """Repository handling persistence and queries for Diary Entries."""

    def __init__(self, db: Session):
        super().__init__(DiaryEntry, db)

    def search_entries(self, query: Optional[str] = None) -> List[DiaryEntry]:
        """Search diary entries."""
        db_query = self.db.query(DiaryEntry)

        if query:
            search_pattern = f"%{query}%"
            db_query = db_query.filter(
                (DiaryEntry.title.ilike(search_pattern)) |
                (DiaryEntry.location.ilike(search_pattern)) |
                (DiaryEntry.journey.ilike(search_pattern)) |
                (DiaryEntry.preview.ilike(search_pattern))
            )

        return db_query.order_by(DiaryEntry.id.desc()).all()

    def get_recent(self, limit: int = 3) -> List[DiaryEntry]:
        """Get the most recent diary entries."""
        return (
            self.db.query(DiaryEntry)
            .order_by(DiaryEntry.id.desc())
            .limit(limit)
            .all()
        )
