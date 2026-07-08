"""
VoyageQuest – Destination Repository.
"""

from typing import List, Optional
from sqlalchemy.orm import Session
from app.models.destination import Destination
from app.repositories.base_repository import BaseRepository


class DestinationRepository(BaseRepository[Destination]):
    """Repository handling persistence and queries for Destinations."""

    def __init__(self, db: Session):
        super().__init__(Destination, db)

    def search_and_filter(
        self,
        category: Optional[str] = None,
        query: Optional[str] = None
    ) -> List[Destination]:
        """Search and filter destinations."""
        db_query = self.db.query(Destination)

        if category and category != "All":
            db_query = db_query.filter(Destination.category == category)

        if query:
            search_pattern = f"%{query}%"
            db_query = db_query.filter(
                (Destination.name.ilike(search_pattern)) |
                (Destination.country.ilike(search_pattern)) |
                (Destination.description.ilike(search_pattern))
            )

        return db_query.all()

    def get_featured(self, limit: int = 4) -> List[Destination]:
        """Get top rated destinations."""
        return (
            self.db.query(Destination)
            .order_by(Destination.rating.desc())
            .limit(limit)
            .all()
        )
