"""Tests for Journey API."""


def test_list_journeys(client):
    res = client.get("/api/journeys")
    assert res.status_code == 200
    body = res.json()
    assert body["success"] is True
    assert isinstance(body["data"], list)
    assert len(body["data"]) >= 4


def test_get_journey_by_id(client):
    res = client.get("/api/journeys/1")
    assert res.status_code == 200
    body = res.json()
    assert body["data"]["id"] == 1
    assert body["data"]["name"] == "Goa Getaway"


def test_get_journey_not_found(client):
    res = client.get("/api/journeys/9999")
    assert res.status_code == 404


def test_create_journey(client):
    payload = {
        "name": "Bali Bliss",
        "location": "Bali, Indonesia",
        "date": "Jul 2025",
        "description": "Tropical paradise",
        "duration": "8 days",
    }
    res = client.post("/api/journeys", json=payload)
    assert res.status_code == 201
    body = res.json()
    assert body["success"] is True
    assert body["data"]["name"] == "Bali Bliss"
    assert "id" in body["data"]


def test_create_journey_validation(client):
    res = client.post("/api/journeys", json={"name": "", "location": "X", "date": "Y"})
    assert res.status_code == 422


def test_update_journey(client):
    res = client.put("/api/journeys/1", json={"status": "In Progress"})
    assert res.status_code == 200
    assert res.json()["data"]["status"] == "In Progress"


def test_update_journey_not_found(client):
    res = client.put("/api/journeys/9999", json={"name": "Nope"})
    assert res.status_code == 404


def test_delete_journey(client):
    # Create then delete
    create_res = client.post("/api/journeys", json={
        "name": "Delete Me",
        "location": "Nowhere",
        "date": "Never",
    })
    new_id = create_res.json()["data"]["id"]
    del_res = client.delete(f"/api/journeys/{new_id}")
    assert del_res.status_code == 200

    # Verify it's gone
    get_res = client.get(f"/api/journeys/{new_id}")
    assert get_res.status_code == 404


def test_journey_map(client):
    res = client.get("/api/journeys/map")
    assert res.status_code == 200
    body = res.json()
    assert isinstance(body["data"], list)
    assert len(body["data"]) >= 5
    # Check milestone shape
    milestone = body["data"][0]
    assert "trip_number" in milestone
    assert "status" in milestone
    assert "x" in milestone
    assert "y" in milestone
