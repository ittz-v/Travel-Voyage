"""
VoyageQuest – User & Profile Models.
Enforces separation of User authentication details and Profile customization.
"""

from sqlalchemy import Column, Integer, String, ForeignKey
from sqlalchemy.orm import relationship
from app.core.database import Base
from app.models.base import AuditMixin


class User(Base, AuditMixin):
    """User authentication and registration credentials."""
    
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    email = Column(String, unique=True, index=True, nullable=True)
    password_hash = Column(String, nullable=True)

    # 1-to-1 relationship with Profile
    profile = relationship(
        "Profile", 
        back_populates="user", 
        uselist=False, 
        cascade="all, delete-orphan"
    )


class Profile(Base, AuditMixin):
    """User personalization, active companion selection, and RPG settings."""
    
    __tablename__ = "profiles"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False, unique=True)
    name = Column(String, nullable=False, default="Voyager")
    avatar = Column(String, nullable=False, default="explorer")
    companion_id = Column(String, ForeignKey("companions.id"), nullable=False, default="explorer")

    user = relationship("User", back_populates="profile")
    companion = relationship("Companion")


