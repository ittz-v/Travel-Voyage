"""
Shared pytest fixtures for VoyageQuest backend tests.
Uses an in-memory SQLite database to isolate tests and speed up execution.
"""

import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from app.main import app
from app.models import Base
from app.core.database import get_db
from app.core.seeding import seed_database


from sqlalchemy.pool import StaticPool

engine = create_engine(
    "sqlite://",
    connect_args={"check_same_thread": False},
    poolclass=StaticPool
)
TestingSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine, expire_on_commit=False)


from sqlalchemy import text

@pytest.fixture(scope="function")
def db():
    """Create a fresh database schema, seed default records, and yield session."""
    with engine.connect() as conn:
        conn.execute(text("PRAGMA foreign_keys=OFF"))
        conn.commit()
        
    Base.metadata.create_all(bind=engine)
    
    with engine.connect() as conn:
        conn.execute(text("PRAGMA foreign_keys=ON"))
        conn.commit()
        
    db_session = TestingSessionLocal()
    try:
        seed_database(db_session)
        yield db_session
    finally:
        db_session.close()
        with engine.connect() as conn:
            conn.execute(text("PRAGMA foreign_keys=OFF"))
            conn.commit()
        Base.metadata.drop_all(bind=engine)


@pytest.fixture(scope="function")
def client(db):
    """Provide a FastAPI TestClient with overridden database session dependency."""
    def _get_db_override():
        try:
            yield db
        finally:
            pass
            
    app.dependency_overrides[get_db] = _get_db_override
    with TestClient(app) as test_client:
        yield test_client
    app.dependency_overrides.clear()
