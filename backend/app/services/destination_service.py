"""
Business logic for Destinations.
"""

from copy import deepcopy
from app.data import store


def get_all_destinations() -> list[dict]:
    """Return all destinations."""
    with store.lock:
        return deepcopy(store.destinations)


def get_destination_by_id(destination_id: int) -> dict | None:
    """Return a single destination by ID."""
    with store.lock:
        for dest in store.destinations:
            if dest["id"] == destination_id:
                return deepcopy(dest)
        return None


def create_destination(data: dict) -> dict:
    """Create a new destination and return it."""
    with store.lock:
        new_id = store.next_destination_id()
        destination = {"id": new_id, **data}
        store.destinations.append(destination)
        return deepcopy(destination)


def update_destination(destination_id: int, data: dict) -> dict | None:
    """Update a destination. Returns updated destination or None."""
    with store.lock:
        for dest in store.destinations:
            if dest["id"] == destination_id:
                for key, value in data.items():
                    if value is not None:
                        dest[key] = value
                return deepcopy(dest)
        return None


def delete_destination(destination_id: int) -> bool:
    """Delete a destination. Returns True if deleted."""
    with store.lock:
        for i, dest in enumerate(store.destinations):
            if dest["id"] == destination_id:
                store.destinations.pop(i)
                return True
        return False

