"""
Business logic for Dashboard (aggregated home page data).
Composes data from multiple services to minimize frontend API calls.
"""

from app.data import store
from app.services import (
    character_service,
    destination_service,
    journey_service,
    weather_service,
    diary_service,
    profile_service,
)


def get_dashboard() -> dict:
    """
    Build the aggregated dashboard payload.
    Returns selected companion, featured destinations, recent journeys,
    milestones, weather, diary highlights, and profile stats.
    """
    with store.lock:
        # Selected companion
        selected_id = character_service.get_selected_character_id()
        selected_companion = character_service.get_character_by_id(selected_id)

        # Featured destinations (top 4 by rating)
        all_destinations = destination_service.get_all_destinations()
        featured = sorted(all_destinations, key=lambda d: d.get("rating", 0), reverse=True)[:4]

        # Recent journeys (last 4)
        all_journeys = journey_service.get_all_journeys()
        recent_journeys = all_journeys[-4:]

        # Milestones
        milestones = journey_service.get_all_milestones()

        # Weather
        weather = weather_service.get_weather()

        # Recent diary entries (last 3)
        all_diary = diary_service.get_all_entries()
        recent_diary = all_diary[-3:]

        # Profile stats
        profile = profile_service.get_profile()
        stats = profile.get("stats", {})

        return {
            "selected_companion": selected_companion,
            "featured_destinations": featured,
            "recent_journeys": recent_journeys,
            "milestones": milestones,
            "weather": weather,
            "recent_diary_entries": recent_diary,
            "stats": stats,
        }

