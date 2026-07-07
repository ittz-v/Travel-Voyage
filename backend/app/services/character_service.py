"""
Business logic for Travel Companions.
"""

from copy import deepcopy
from app.data import store


def get_all_characters() -> list[dict]:
    """Return all available travel companions."""
    with store.lock:
        return deepcopy(store.companions)


def get_character_by_id(character_id: str) -> dict | None:
    """Return a single companion by ID, or None if not found."""
    with store.lock:
        for companion in store.companions:
            if companion["id"] == character_id:
                return deepcopy(companion)
        return None


def select_character(character_id: str) -> dict | None:
    """
    Set the active companion. Returns the companion dict if found,
    or None if the ID is invalid.
    """
    with store.lock:
        companion = None
        for c in store.companions:
            if c["id"] == character_id:
                companion = deepcopy(c)
                break
        if companion is None:
            return None
        store.selected_companion_id = character_id
        # Also update profile
        store.user_profile["companion"] = character_id
        return companion


def get_selected_character_id() -> str:
    """Return the ID of the currently selected companion."""
    with store.lock:
        return store.selected_companion_id

