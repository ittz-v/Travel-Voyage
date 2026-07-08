"""
Business logic for User Profile.
"""

from sqlalchemy.orm import Session
from app.repositories.user_repository import ProfileRepository
from app.repositories.badge_repository import BadgeRepository


def get_profile(db: Session) -> dict:
    """
    Return the user profile consolidated with dynamic stats
    and badges retrieved from the database.
    """
    profile_repo = ProfileRepository(db)
    profile = profile_repo.get_by_user_id(1)
    if not profile:
        return {
            "name": "Voyager",
            "avatar": "explorer",
            "companion": "explorer",
            "stats": {"countries_visited": 0, "trips_completed": 0, "photos_taken": 0, "badges_earned": 0},
            "badges": []
        }

    # Fetch badges
    badge_repo = BadgeRepository(db)
    all_badges = badge_repo.get_all()

    # Calculate stats dynamically
    from app.services import dashboard_service
    stats = dashboard_service.calculate_stats(db)

    return {
        "name": profile.name,
        "avatar": profile.avatar,
        "companion": profile.companion_id,
        "stats": stats,
        "badges": all_badges
    }


def update_profile(db: Session, data: dict) -> dict:
    """Update user profile settings (name, avatar, companion) in the database."""
    profile_repo = ProfileRepository(db)
    profile = profile_repo.get_by_user_id(1)
    if profile:
        # Map companion string field to companion_id DB column
        if "companion" in data:
            data["companion_id"] = data.pop("companion")
        profile_repo.update(profile, data)
        
    return get_profile(db)
