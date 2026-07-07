"""
Shared pytest fixtures for VoyageQuest backend tests.
"""

import pytest
from fastapi.testclient import TestClient
from app.main import app


@pytest.fixture
def client():
    """Provide a FastAPI TestClient for each test."""
    return TestClient(app)
