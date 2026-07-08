"""
VoyageQuest – Standardized API response wrapper.
Every endpoint returns this structure for consistency.
"""

from typing import Any, Optional
from pydantic import BaseModel


class APIResponse(BaseModel):
    """
    Uniform envelope for every API response.

    Attributes:
        success: Whether the request succeeded.
        message: Human-readable status message.
        data:    Payload (dict, list, or None).
    """

    success: bool
    message: str
    data: Optional[Any] = None


def success_response(
    data: Any = None,
    message: str = "Success",
) -> dict:
    """Build a successful response dict."""
    return APIResponse(success=True, message=message, data=data).model_dump(by_alias=True)


def error_response(
    message: str = "An error occurred",
    data: Any = None,
) -> dict:
    """Build an error response dict."""
    return APIResponse(success=False, message=message, data=data).model_dump(by_alias=True)

