"""
Profile API routes.
"""

from fastapi import APIRouter
from app.schemas.profile import ProfileUpdateRequest
from app.services import profile_service
from app.core.response import success_response

router = APIRouter(prefix="/profile", tags=["Profile"])


@router.get(
    "",
    summary="Get user profile",
    description="Returns the user profile with stats, badges, and companion info.",
)
def get_profile():
    profile = profile_service.get_profile()
    return success_response(data=profile, message="Profile fetched successfully")


@router.put(
    "",
    summary="Update user profile",
    description="Partially updates the user profile fields (name, avatar, companion).",
)
def update_profile(body: ProfileUpdateRequest):
    profile = profile_service.update_profile(body.model_dump(exclude_unset=True))
    return success_response(data=profile, message="Profile updated successfully")
