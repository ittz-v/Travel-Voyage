"""
Business logic for Magazines.
"""

from typing import List, Optional
from sqlalchemy.orm import Session
from app.models.magazine import Magazine
from app.repositories.magazine_repository import MagazineRepository


def get_all_magazines(db: Session) -> List[Magazine]:
    """Return all magazines."""
    repo = MagazineRepository(db)
    return repo.get_all()


def get_magazine_by_id(db: Session, magazine_id: int) -> Optional[Magazine]:
    """Return a single magazine by ID."""
    repo = MagazineRepository(db)
    return repo.get_by_id(magazine_id)


def create_magazine(db: Session, data: dict) -> Magazine:
    """Create a new magazine draft and return it."""
    repo = MagazineRepository(db)
    # Default initial template and status if missing
    if "status" not in data:
        data["status"] = "draft"
    if "template" not in data:
        data["template"] = "travel-classic"
        
    return repo.create(data)


def update_magazine(db: Session, magazine_id: int, data: dict) -> Optional[Magazine]:
    """Update a magazine. Returns updated magazine or None."""
    repo = MagazineRepository(db)
    mag = repo.get_by_id(magazine_id)
    if mag:
        return repo.update(mag, data)
    return None


def delete_magazine(db: Session, magazine_id: int) -> bool:
    """Delete a magazine. Returns True if deleted."""
    repo = MagazineRepository(db)
    mag = repo.get_by_id(magazine_id)
    if mag:
        return repo.delete(mag)
    return False
