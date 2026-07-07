"""Tests for Dashboard API."""


def test_dashboard(client):
    res = client.get("/api/dashboard")
    assert res.status_code == 200
    body = res.json()
    assert body["success"] is True
    data = body["data"]

    # Check all expected keys are present
    assert "selected_companion" in data
    assert "featured_destinations" in data
    assert "recent_journeys" in data
    assert "milestones" in data
    assert "weather" in data
    assert "recent_diary_entries" in data
    assert "stats" in data

    # Verify types
    assert isinstance(data["featured_destinations"], list)
    assert isinstance(data["recent_journeys"], list)
    assert isinstance(data["milestones"], list)
    assert isinstance(data["stats"], dict)

    # Companion should exist
    assert data["selected_companion"] is not None
    assert "name" in data["selected_companion"]


def test_health_check(client):
    res = client.get("/")
    assert res.status_code == 200
    assert res.json()["success"] is True


def test_weather(client):
    res = client.get("/api/weather")
    assert res.status_code == 200
    data = res.json()["data"]
    assert "temperature" in data
    assert "forecast" in data
    assert isinstance(data["forecast"], list)


def test_explore(client):
    res = client.get("/api/explore")
    assert res.status_code == 200
    data = res.json()["data"]
    assert "featured_destinations" in data
    assert "travel_tips" in data


def test_profile(client):
    res = client.get("/api/profile")
    assert res.status_code == 200
    data = res.json()["data"]
    assert "name" in data
    assert "stats" in data
    assert "badges" in data


def test_update_profile(client):
    res = client.put("/api/profile", json={"name": "Adventurer"})
    assert res.status_code == 200
    assert res.json()["data"]["name"] == "Adventurer"


def test_magazines(client):
    res = client.get("/api/magazines")
    assert res.status_code == 200
    assert isinstance(res.json()["data"], list)


def test_create_magazine(client):
    res = client.post("/api/magazines", json={"title": "Test Mag"})
    assert res.status_code == 201
    assert res.json()["data"]["title"] == "Test Mag"
    assert res.json()["data"]["status"] == "draft"
