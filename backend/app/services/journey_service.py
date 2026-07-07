"""
Business logic for Journeys and Adventure Map milestones.
"""

from copy import deepcopy
from app.data import store


# ── Journeys ──────────────────────────────────────────────────

def get_all_journeys() -> list[dict]:
    """Return all journeys."""
    with store.lock:
        return deepcopy(store.journeys)


def get_journey_by_id(journey_id: int) -> dict | None:
    """Return a single journey by ID."""
    with store.lock:
        for journey in store.journeys:
            if journey["id"] == journey_id:
                return deepcopy(journey)
        return None


def create_journey(data: dict) -> dict:
    """Create a new journey and return it."""
    with store.lock:
        new_id = store.next_journey_id()
        journey = {"id": new_id, **data}
        store.journeys.append(journey)
        return deepcopy(journey)


def update_journey(journey_id: int, data: dict) -> dict | None:
    """Update a journey. Returns updated journey or None if not found."""
    with store.lock:
        for journey in store.journeys:
            if journey["id"] == journey_id:
                for key, value in data.items():
                    if value is not None:
                        journey[key] = value
                return deepcopy(journey)
        return None


def delete_journey(journey_id: int) -> bool:
    """Delete a journey. Returns True if deleted, False if not found."""
    with store.lock:
        for i, journey in enumerate(store.journeys):
            if journey["id"] == journey_id:
                store.journeys.pop(i)
                return True
        return False


# ── Milestones ────────────────────────────────────────────────

def get_all_milestones() -> list[dict]:
    """Return all adventure map milestones."""
    with store.lock:
        return deepcopy(store.milestones)

