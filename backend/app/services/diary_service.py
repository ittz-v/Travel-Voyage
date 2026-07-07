"""
Business logic for Diary Entries.
"""

from copy import deepcopy
from app.data import store


def get_all_entries() -> list[dict]:
    """Return all diary entries."""
    with store.lock:
        return deepcopy(store.diary_entries)


def get_entry_by_id(entry_id: int) -> dict | None:
    """Return a single diary entry by ID."""
    with store.lock:
        for entry in store.diary_entries:
            if entry["id"] == entry_id:
                return deepcopy(entry)
        return None


def create_entry(data: dict) -> dict:
    """Create a new diary entry and return it."""
    with store.lock:
        new_id = store.next_diary_id()
        entry = {"id": new_id, **data}
        store.diary_entries.append(entry)
        return deepcopy(entry)


def update_entry(entry_id: int, data: dict) -> dict | None:
    """Update a diary entry. Returns updated entry or None."""
    with store.lock:
        for entry in store.diary_entries:
            if entry["id"] == entry_id:
                for key, value in data.items():
                    if value is not None:
                        entry[key] = value
                return deepcopy(entry)
        return None


def delete_entry(entry_id: int) -> bool:
    """Delete a diary entry. Returns True if deleted."""
    with store.lock:
        for i, entry in enumerate(store.diary_entries):
            if entry["id"] == entry_id:
                store.diary_entries.pop(i)
                return True
        return False

