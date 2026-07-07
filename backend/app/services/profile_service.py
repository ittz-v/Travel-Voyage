"""
Business logic for User Profile.
"""

from copy import deepcopy
from app.data import store


def get_profile() -> dict:
    """Return the user profile."""
    with store.lock:
        return deepcopy(store.user_profile)


def update_profile(data: dict) -> dict:
    """Update top-level profile fields. Returns updated profile."""
    with store.lock:
        for key, value in data.items():
            if value is not None and key in store.user_profile:
                store.user_profile[key] = value
        return deepcopy(store.user_profile)

