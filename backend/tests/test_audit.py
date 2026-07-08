"""
VoyageQuest – Week 3 Engineering Audit & Verification Tests.
Validates database constraints (SQLite foreign key enforcement, cascades),
API parameters (destinations category/query filters, diary query filter),
and coordinate validation ranges (-90 to 90 lat, -180 to 180 lng).
"""

import pytest
from sqlalchemy.exc import IntegrityError
from app.models.diary import DiaryEntry
from app.models.journey import Journey


def test_sqlite_foreign_key_enforcement(db):
    """Test that SQLite foreign key constraint is active and rejects orphans."""
    invalid_entry = DiaryEntry(
        title="Orphan Entry",
        location="Somewhere",
        date="Jul 7, 2025",
        journey="No Journey",
        trip_id=99999,  # Non-existent journey ID
    )
    db.add(invalid_entry)
    with pytest.raises(IntegrityError):
        db.commit()
    db.rollback()


def test_cascade_delete_journey_diaries(db, client):
    """Test that deleting a journey cascade-deletes all associated diary entries."""
    # 1. Create a Journey
    journey_res = client.post("/api/journeys", json={
        "name": "Cascade Test Trip",
        "location": "Cascade City",
        "date": "Aug 2025",
        "status": "Planned",
        "description": "Test cascade delete",
    })
    assert journey_res.status_code == 201
    journey_id = journey_res.json()["data"]["id"]

    # 2. Create Diary Entry linked to the Journey
    diary_res = client.post("/api/diary", json={
        "title": "Cascade Memo",
        "location": "Cascade City",
        "date": "Aug 12, 2025",
        "mood": "🧪",
        "preview": "This diary should be deleted when journey is deleted.",
        "journey": "Cascade Test Trip",
        "trip_id": journey_id,
    })
    assert diary_res.status_code == 201
    diary_id = diary_res.json()["data"]["id"]

    # 3. Verify diary entry exists in database
    assert db.query(DiaryEntry).filter(DiaryEntry.id == diary_id).first() is not None

    # 4. Delete the Journey
    del_res = client.delete(f"/api/journeys/{journey_id}")
    assert del_res.status_code == 200

    # 5. Verify diary entry is automatically deleted (cascade)
    # Exclude from session cache to get live DB state
    db.expire_all()
    assert db.query(DiaryEntry).filter(DiaryEntry.id == diary_id).first() is None


def test_destination_filtering_and_search(client):
    """Test category filtering and search query parameters on destinations API."""
    # Test Category Filter: Beach
    res_beach = client.get("/api/destinations?category=Beach")
    assert res_beach.status_code == 200
    beach_data = res_beach.json()["data"]
    assert len(beach_data) > 0
    for dest in beach_data:
        assert dest["category"] == "Beach"

    # Test Search Query: "Taj Mahal"
    res_search = client.get("/api/destinations?query=Taj%20Mahal")
    assert res_search.status_code == 200
    search_data = res_search.json()["data"]
    assert len(search_data) == 1
    assert search_data[0]["name"] == "Taj Mahal"


def test_diary_search_filter(client):
    """Test search query parameter on diary entries API."""
    res = client.get("/api/diary?query=Sunset")
    assert res.status_code == 200
    data = res.json()["data"]
    assert len(data) >= 1
    assert "Sunset" in data[0]["title"] or "sunset" in data[0]["preview"].lower()


def test_coordinates_range_validation(client):
    """Test that coordinates must be within valid range (-90 to 90 lat, -180 to 180 lng)."""
    # 1. Invalid Latitude (> 90)
    res_lat_high = client.post("/api/destinations", json={
        "name": "North Pole Extreme",
        "country": "Arctic",
        "coordinates": {"lat": 95.0, "lng": 0.0}
    })
    assert res_lat_high.status_code == 422

    # 2. Invalid Longitude (< -180)
    res_lng_low = client.post("/api/destinations", json={
        "name": "Lost Island",
        "country": "Pacific",
        "coordinates": {"lat": 0.0, "lng": -190.0}
    })
    assert res_lng_low.status_code == 422

    # 3. Valid Coordinates
    res_valid = client.post("/api/destinations", json={
        "name": "Equator Point",
        "country": "Ecuador",
        "coordinates": {"lat": 0.0, "lng": -78.5}
    })
    assert res_valid.status_code == 201
