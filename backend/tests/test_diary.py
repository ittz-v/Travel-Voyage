"""Tests for Diary API."""


def test_list_diary_entries(client):
    res = client.get("/api/diary")
    assert res.status_code == 200
    body = res.json()
    assert body["success"] is True
    assert isinstance(body["data"], list)
    assert len(body["data"]) >= 4


def test_create_diary_entry(client):
    payload = {
        "title": "Test Entry",
        "location": "Test City",
        "date": "Jul 7, 2025",
        "mood": "✍️",
        "preview": "This is a test diary entry.",
    }
    res = client.post("/api/diary", json=payload)
    assert res.status_code == 201
    body = res.json()
    assert body["data"]["title"] == "Test Entry"


def test_create_diary_validation(client):
    res = client.post("/api/diary", json={"title": "", "location": "X", "date": "Y"})
    assert res.status_code == 422


def test_update_diary_entry(client):
    res = client.put("/api/diary/1", json={"mood": "🎉"})
    assert res.status_code == 200
    assert res.json()["data"]["mood"] == "🎉"


def test_delete_diary_entry(client):
    create_res = client.post("/api/diary", json={
        "title": "Delete Me",
        "location": "Nowhere",
        "date": "Never",
    })
    new_id = create_res.json()["data"]["id"]
    del_res = client.delete(f"/api/diary/{new_id}")
    assert del_res.status_code == 200
