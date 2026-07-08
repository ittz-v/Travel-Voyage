"""
Business logic for Diary Entries.
"""

from typing import List, Optional
from sqlalchemy.orm import Session
from app.models.diary import DiaryEntry
from app.repositories.diary_repository import DiaryRepository


def get_all_entries(db: Session, query: Optional[str] = None) -> List[DiaryEntry]:
    """Return all diary entries, with optional search query."""
    repo = DiaryRepository(db)
    if query:
        return repo.search_entries(query)
    return repo.get_all()


def get_entry_by_id(db: Session, entry_id: int) -> Optional[DiaryEntry]:
    """Return a single diary entry by ID."""
    repo = DiaryRepository(db)
    return repo.get_by_id(entry_id)


def create_entry(db: Session, data: dict) -> DiaryEntry:
    """Create a new diary entry and return it."""
    repo = DiaryRepository(db)
    return repo.create(data)


def update_entry(db: Session, entry_id: int, data: dict) -> Optional[DiaryEntry]:
    """Update a diary entry. Returns updated entry or None."""
    repo = DiaryRepository(db)
    entry = repo.get_by_id(entry_id)
    if entry:
        return repo.update(entry, data)
    return None


def delete_entry(db: Session, entry_id: int) -> bool:
    """Delete a diary entry. Returns True if deleted."""
    repo = DiaryRepository(db)
    entry = repo.get_by_id(entry_id)
    if entry:
        return repo.delete(entry)
    return False
