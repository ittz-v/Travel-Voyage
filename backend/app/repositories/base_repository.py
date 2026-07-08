"""
VoyageQuest – Base Repository.
Provides standard synchronous query operations inherited by child repositories.
"""

from typing import Generic, TypeVar, Type, List, Optional
from sqlalchemy.orm import Session
from app.core.database import Base

ModelType = TypeVar("ModelType", bound=Base)


class BaseRepository(Generic[ModelType]):
    """Generic repository containing reusable data access logic."""

    def __init__(self, model: Type[ModelType], db: Session):
        self.model = model
        self.db = db

    def get_by_id(self, id_val) -> Optional[ModelType]:
        """Fetch a single record by primary key."""
        return self.db.query(self.model).filter(self.model.id == id_val).first()

    def get_all(self) -> List[ModelType]:
        """Fetch all records in a table."""
        return self.db.query(self.model).all()

    def create(self, obj_in: dict) -> ModelType:
        """Create a new record in the database."""
        db_obj = self.model(**obj_in)
        self.db.add(db_obj)
        self.db.commit()
        self.db.refresh(db_obj)
        return db_obj

    def update(self, db_obj: ModelType, obj_in: dict) -> ModelType:
        """Update fields of an existing record."""
        for field, value in obj_in.items():
            if hasattr(db_obj, field):
                setattr(db_obj, field, value)
        self.db.add(db_obj)
        self.db.commit()
        self.db.refresh(db_obj)
        return db_obj

    def delete(self, db_obj: ModelType) -> bool:
        """Delete a record from the database."""
        self.db.delete(db_obj)
        self.db.commit()
        return True
