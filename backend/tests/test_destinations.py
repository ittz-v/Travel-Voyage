"""Tests for Destination API."""


def test_list_destinations(client):
    res = client.get("/api/destinations")
    assert res.status_code == 200
    body = res.json()
    assert body["success"] is True
    assert isinstance(body["data"], list)
    assert len(body["data"]) >= 8


def test_get_destination_by_id(client):
    res = client.get("/api/destinations/1")
    assert res.status_code == 200
    body = res.json()
    assert body["data"]["id"] == 1
    assert body["data"]["name"] == "Taj Mahal"


def test_get_destination_not_found(client):
    res = client.get("/api/destinations/9999")
    assert res.status_code == 404


def test_create_destination(client):
    payload = {
        "name": "Santorini",
        "country": "Greece",
        "rating": 4.8,
        "category": "Beach",
        "description": "White-washed buildings and stunning sunsets",
        "highlights": ["Sunsets", "Architecture", "Wine"],
    }
    res = client.post("/api/destinations", json=payload)
    assert res.status_code == 201
    body = res.json()
    assert body["data"]["name"] == "Santorini"


def test_update_destination(client):
    res = client.put("/api/destinations/1", json={"rating": 5.0})
    assert res.status_code == 200
    assert res.json()["data"]["rating"] == 5.0


def test_delete_destination(client):
    create_res = client.post("/api/destinations", json={
        "name": "Delete Me",
        "country": "Test",
    })
    new_id = create_res.json()["data"]["id"]
    del_res = client.delete(f"/api/destinations/{new_id}")
    assert del_res.status_code == 200
