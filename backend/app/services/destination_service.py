"""
Business logic for Destinations.
"""

from typing import List, Optional
from sqlalchemy.orm import Session
from app.models.destination import Destination
from app.repositories.destination_repository import DestinationRepository


def get_all_destinations(db: Session, category: Optional[str] = None, query: Optional[str] = None) -> List[Destination]:
    """Return all destinations, with optional category and search filters."""
    repo = DestinationRepository(db)
    if category or query:
        return repo.search_and_filter(category=category, query=query)
    return repo.get_all()


def get_destination_by_id(db: Session, destination_id: int) -> Optional[Destination]:
    """Return a single destination by ID."""
    repo = DestinationRepository(db)
    return repo.get_by_id(destination_id)


def create_destination(db: Session, data: dict) -> Destination:
    """Create a new destination and return it."""
    repo = DestinationRepository(db)
    
    # Standardize comma-separated highlights format for DB string column
    highlights = data.get("highlights", [])
    if isinstance(highlights, list):
        data["highlights"] = ",".join(highlights)
        
    return repo.create(data)


def update_destination(db: Session, destination_id: int, data: dict) -> Optional[Destination]:
    """Update a destination. Returns updated destination or None."""
    repo = DestinationRepository(db)
    dest = repo.get_by_id(destination_id)
    if dest:
        # Standardize highlights if provided as list
        highlights = data.get("highlights")
        if highlights is not None and isinstance(highlights, list):
            data["highlights"] = ",".join(highlights)
        return repo.update(dest, data)
    return None


def delete_destination(db: Session, destination_id: int) -> bool:
    """Delete a destination. Returns True if deleted."""
    repo = DestinationRepository(db)
    dest = repo.get_by_id(destination_id)
    if dest:
        return repo.delete(dest)
    return False
