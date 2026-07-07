"""
Business logic for Weather data.
Returns mock weather — will be replaced by a real weather API in a future milestone.
"""

from copy import deepcopy
from app.data import store


def get_weather() -> dict:
    """Return current mock weather data."""
    with store.lock:
        return deepcopy(store.weather_data)

