"""
Aggregation logic for the Explore/Dashboard home page.
Calculates stats and feeds unified data to the frontend in a single request.
"""

from sqlalchemy.orm import Session
from app.models.journey import Journey
from app.models.diary import DiaryEntry
from app.models.badge import Badge
from app.services import character_service, destination_service, journey_service, diary_service, weather_service


def calculate_stats(db: Session) -> dict:
    """Compute dashboard statistics dynamically from live database records."""
    trips_completed = db.query(Journey).filter(Journey.status == "Completed").count()

    # Determine unique countries from completed journey locations
    completed_journeys = db.query(Journey).filter(Journey.status == "Completed").all()
    countries = set()
    for j in completed_journeys:
        if j.location:
            parts = j.location.split(",")
            countries.add(parts[-1].strip())
    countries_visited = len(countries)

    # Photos taken = count of diary entries with a valid image
    photos_taken = db.query(DiaryEntry).filter(DiaryEntry.image.isnot(None), DiaryEntry.image != "").count()

    # Badges earned = count of unlocked badges
    badges_earned = db.query(Badge).filter(Badge.unlocked == True).count()

    return {
        "countries_visited": countries_visited,
        "trips_completed": trips_completed,
        "photos_taken": photos_taken,
        "badges_earned": badges_earned,
    }


def get_dashboard_data(db: Session) -> dict:
    """Consolidate recent journeys, companion, weather, milestones, and stats."""
    # 1. Selected Companion
    selected_id = character_service.get_selected_character_id(db)
    companion = character_service.get_character_by_id(db, selected_id)

    # 2. Top 4 Featured Destinations
    destinations = destination_service.get_all_destinations(db)
    featured = sorted(destinations, key=lambda d: d.rating, reverse=True)[:4]

    # 3. Top 3 Recent Journeys
    journeys = journey_service.get_all_journeys(db)
    recent_journeys = sorted(journeys, key=lambda j: j.id, reverse=True)[:3]

    # 4. Milestones
    milestones = journey_service.get_all_milestones(db)

    # 5. Weather
    weather = weather_service.get_weather(db)

    # 6. Top 3 Recent Diary Entries
    diary_entries = diary_service.get_all_entries(db)
    recent_diary = sorted(diary_entries, key=lambda e: e.id, reverse=True)[:3]

    # 7. Stats
    stats = calculate_stats(db)

    return {
        "selected_companion": companion,
        "featured_destinations": featured,
        "recent_journeys": recent_journeys,
        "milestones": milestones,
        "weather": weather,
        "recent_diary_entries": recent_diary,
        "stats": stats,
    }
