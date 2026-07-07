"""Tests for Character / Companion API."""


def test_list_characters(client):
    res = client.get("/api/characters")
    assert res.status_code == 200
    body = res.json()
    assert body["success"] is True
    assert isinstance(body["data"], list)
    assert len(body["data"]) >= 8


def test_get_character_by_id(client):
    res = client.get("/api/characters/explorer")
    assert res.status_code == 200
    body = res.json()
    assert body["data"]["id"] == "explorer"
    assert body["data"]["name"] == "Explorer"


def test_get_character_not_found(client):
    res = client.get("/api/characters/nonexistent")
    assert res.status_code == 404
    assert res.json()["success"] is False


def test_select_character(client):
    res = client.post("/api/characters/select", json={"character_id": "photographer"})
    assert res.status_code == 200
    body = res.json()
    assert body["success"] is True
    assert body["data"]["selected_id"] == "photographer"


def test_select_character_invalid(client):
    res = client.post("/api/characters/select", json={"character_id": "invalid-id"})
    assert res.status_code == 404


def test_select_character_empty_id(client):
    res = client.post("/api/characters/select", json={"character_id": ""})
    assert res.status_code == 422


def test_get_selected_character(client):
    # First select one
    client.post("/api/characters/select", json={"character_id": "backpacker"})
    res = client.get("/api/characters/selected")
    assert res.status_code == 200
    body = res.json()
    assert body["data"]["selected_id"] == "backpacker"
