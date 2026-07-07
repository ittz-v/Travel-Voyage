"""
Business logic for Magazines.
"""

from copy import deepcopy
from app.data import store


def get_all_magazines() -> list[dict]:
    """Return all magazines."""
    with store.lock:
        return deepcopy(store.magazines)


def get_magazine_by_id(magazine_id: int) -> dict | None:
    """Return a single magazine by ID."""
    with store.lock:
        for mag in store.magazines:
            if mag["id"] == magazine_id:
                return deepcopy(mag)
        return None


def create_magazine(data: dict) -> dict:
    """Create a new magazine draft and return it."""
    with store.lock:
        new_id = store.next_magazine_id()
        magazine = {"id": new_id, "status": "draft", **data}
        store.magazines.append(magazine)
        return deepcopy(magazine)

