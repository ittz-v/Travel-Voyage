"""
VoyageQuest – Journey Repository.
Custom data access layer for Journeys and JourneyStops.
"""

from typing import List, Optional
from sqlalchemy.orm import Session
from app.models.journey import Journey, JourneyStop
from app.repositories.base_repository import BaseRepository


class JourneyRepository(BaseRepository[Journey]):
    """Repository handling persistence and queries for Journeys and Stops."""

    def __init__(self, db: Session):
        super().__init__(Journey, db)

    def search_and_filter(
        self,
        status: Optional[str] = None,
        query: Optional[str] = None,
        sort_by: Optional[str] = None
    ) -> List[Journey]:
        """Search, filter, and sort journeys in the database."""
        db_query = self.db.query(Journey)

        # ── Filtering ─────────────────────────────────────────────────
        if status and status != "All":
            db_query = db_query.filter(Journey.status == status)

        if query:
            search_pattern = f"%{query}%"
            db_query = db_query.filter(
                (Journey.name.ilike(search_pattern)) |
                (Journey.location.ilike(search_pattern)) |
                (Journey.description.ilike(search_pattern))
            )

        # ── Sorting ───────────────────────────────────────────────────
        if sort_by == "Newest":
            db_query = db_query.order_by(Journey.id.desc())
        elif sort_by == "Oldest":
            db_query = db_query.order_by(Journey.id.asc())
        elif sort_by == "Alphabetical":
            db_query = db_query.order_by(Journey.name.asc())
        elif sort_by == "Recently Updated":
            db_query = db_query.order_by(Journey.updated_at.desc())
        else:
            db_query = db_query.order_by(Journey.id.desc())  # Default to newest

        return db_query.all()

    # ── JourneyStops Operations ───────────────────────────────────────

    def get_stops_for_journey(self, journey_id: int) -> List[JourneyStop]:
        """Fetch all destination stops mapped to a journey."""
        return (
            self.db.query(JourneyStop)
            .filter(JourneyStop.journey_id == journey_id)
            .order_by(JourneyStop.order)
            .all()
        )

    def add_stop_to_journey(self, journey_id: int, destination_id: int, order: int) -> JourneyStop:
        """Add a destination stop link to a journey."""
        stop = JourneyStop(journey_id=journey_id, destination_id=destination_id, order=order)
        self.db.add(stop)
        self.db.commit()
        self.db.refresh(stop)
        return stop

    def clear_stops_for_journey(self, journey_id: int) -> None:
        """Delete all destination stops mapped to a journey."""
        self.db.query(JourneyStop).filter(JourneyStop.journey_id == journey_id).delete()
        self.db.commit()
