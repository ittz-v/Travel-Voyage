"""
VoyageQuest – Companion & Milestone Repositories.
"""

from sqlalchemy.orm import Session
from app.models.companion import Companion, Milestone
from app.repositories.base_repository import BaseRepository


class CompanionRepository(BaseRepository[Companion]):
    """Repository handling persistence for Travel Companions."""

    def __init__(self, db: Session):
        super().__init__(Companion, db)


class MilestoneRepository(BaseRepository[Milestone]):
    """Repository handling persistence for Map Milestones."""

    def __init__(self, db: Session):
        super().__init__(Milestone, db)

    def get_ordered_milestones(self):
        """Fetch all milestones ordered by trip number."""
        return self.db.query(Milestone).order_by(Milestone.trip_number.asc()).all()
