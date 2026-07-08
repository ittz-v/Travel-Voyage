"""
VoyageQuest – Base Model & Audit Mixin.
Provides common fields (created_at, updated_at) to all models.
"""

from datetime import datetime, timezone
from sqlalchemy import Column, DateTime
from app.core.database import Base


def utc_now():
    """Return timezone-naive UTC datetime to avoid Python 3.12+ deprecation warnings."""
    return datetime.now(timezone.utc).replace(tzinfo=None)


class AuditMixin:
    """Mixin to add audit columns (created_at, updated_at) to database models."""
    
    created_at = Column(
        DateTime, 
        default=utc_now, 
        nullable=False
    )
    updated_at = Column(
        DateTime, 
        default=utc_now, 
        onupdate=utc_now, 
        nullable=False
    )

