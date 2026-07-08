"""
Explore API routes.
Returns curated discovery data for the Explore page.
"""

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.services import destination_service
from app.core.response import success_response
from app.core.database import get_db

router = APIRouter(prefix="/explore", tags=["Explore"])


@router.get(
    "",
    summary="Get explore page data",
    description="Returns featured destinations, popular places, and travel tips for discovery.",
)
def get_explore(db: Session = Depends(get_db)):
    all_destinations = destination_service.get_all_destinations(db)

    # Featured: top-rated
    featured = sorted(all_destinations, key=lambda d: d.rating or 0.0, reverse=True)[:4]

    # Popular: Beach destinations
    popular = [d for d in all_destinations if d.category == "Beach"]

    # Recommended adventures: Adventure + Mountain categories
    adventures = [
        d for d in all_destinations
        if d.category in ("Adventure", "Mountain")
    ]

    travel_tips = [
        {"id": 1, "title": "Pack Light", "description": "Bring only essentials for maximum flexibility.", "icon": "🎒"},
        {"id": 2, "title": "Learn Local Phrases", "description": "A few words in the local language go a long way.", "icon": "🗣️"},
        {"id": 3, "title": "Stay Hydrated", "description": "Always carry a water bottle, especially in tropical climates.", "icon": "💧"},
        {"id": 4, "title": "Travel Insurance", "description": "Never travel without comprehensive insurance coverage.", "icon": "🛡️"},
    ]

    return success_response(
        data={
            "featured_destinations": featured,
            "popular_places": popular,
            "recommended_adventures": adventures,
            "travel_tips": travel_tips,
        },
        message="Explore data fetched successfully",
    )
