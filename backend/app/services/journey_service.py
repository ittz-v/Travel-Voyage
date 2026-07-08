"""
Business logic for Journeys and Adventure Map milestones.
"""

from typing import List, Optional
from sqlalchemy.orm import Session
from app.models.journey import Journey, JourneyStop
from app.models.companion import Milestone
from app.repositories.journey_repository import JourneyRepository
from app.repositories.destination_repository import DestinationRepository
from app.repositories.companion_repository import MilestoneRepository


def get_all_journeys(db: Session) -> List[Journey]:
    """Return all journeys."""
    repo = JourneyRepository(db)
    return repo.get_all()


def get_journey_by_id(db: Session, journey_id: int) -> Optional[Journey]:
    """Return a single journey by ID."""
    repo = JourneyRepository(db)
    return repo.get_by_id(journey_id)


def create_journey(db: Session, data: dict) -> Journey:
    """Create a new journey and return it."""
    repo = JourneyRepository(db)
    journey = repo.create(data)

    # Automatically associate with a matching Destination if it exists
    location = data.get("location", "")
    if location:
        dest_repo = DestinationRepository(db)
        destinations = dest_repo.get_all()
        matching_dest = None
        for dest in destinations:
            if dest.name.lower() in location.lower() or location.lower() in dest.name.lower():
                matching_dest = dest
                break
        
        if matching_dest:
            repo.add_stop_to_journey(journey.id, matching_dest.id, order=0)

    return journey


def update_journey(db: Session, journey_id: int, data: dict) -> Optional[Journey]:
    """Update a journey. Returns updated journey or None if not found."""
    repo = JourneyRepository(db)
    journey = repo.get_by_id(journey_id)
    if journey:
        return repo.update(journey, data)
    return None


def delete_journey(db: Session, journey_id: int) -> bool:
    """Delete a journey. Returns True if deleted, False if not found."""
    repo = JourneyRepository(db)
    journey = repo.get_by_id(journey_id)
    if journey:
        return repo.delete(journey)
    return False


# ── Milestones ────────────────────────────────────────────────

def get_all_milestones(db: Session) -> List[Milestone]:
    """Return all adventure map milestones."""
    repo = MilestoneRepository(db)
    return repo.get_ordered_milestones()
