"""Backend tests for Disha Gupta portfolio - root, contact endpoints."""
import os
import pytest
import requests

BASE_URL = os.environ.get('REACT_APP_BACKEND_URL', 'https://ml-solutions-hub-1.preview.emergentagent.com').rstrip('/')
# Read from frontend/.env override if needed
try:
    with open('/app/frontend/.env') as f:
        for line in f:
            if line.startswith('REACT_APP_BACKEND_URL='):
                BASE_URL = line.split('=', 1)[1].strip().rstrip('/')
except Exception:
    pass


@pytest.fixture
def api():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


# Root endpoint
def test_root_returns_message(api):
    r = api.get(f"{BASE_URL}/api/")
    assert r.status_code == 200
    data = r.json()
    assert "message" in data
    assert "Disha" in data["message"]


# POST /api/contact - happy path + GET persistence
def test_contact_create_and_list(api):
    payload = {
        "name": "TEST_User",
        "email": "test_user@example.com",
        "subject": "TEST_subject",
        "message": "TEST_hello from pytest"
    }
    r = api.post(f"{BASE_URL}/api/contact", json=payload)
    assert r.status_code == 200, r.text
    data = r.json()
    assert data["name"] == payload["name"]
    assert data["email"] == payload["email"]
    assert data["subject"] == payload["subject"]
    assert data["message"] == payload["message"]
    assert "id" in data and isinstance(data["id"], str)
    assert "timestamp" in data

    # GET list - most recent first; our message should be present
    g = api.get(f"{BASE_URL}/api/contact")
    assert g.status_code == 200
    items = g.json()
    assert isinstance(items, list)
    ids = [it.get("id") for it in items]
    assert data["id"] in ids
    # Verify ordering - newest first
    if len(items) >= 2:
        # timestamps must be non-increasing
        ts = [it["timestamp"] for it in items[:5]]
        assert ts == sorted(ts, reverse=True)


# POST /api/contact invalid email -> 422
def test_contact_invalid_email(api):
    r = api.post(f"{BASE_URL}/api/contact", json={
        "name": "TEST_x", "email": "not-an-email", "subject": "", "message": "hi"
    })
    assert r.status_code == 422


# POST /api/contact missing required field -> 422
def test_contact_missing_required(api):
    r = api.post(f"{BASE_URL}/api/contact", json={
        "email": "test@example.com", "message": "no name"
    })
    assert r.status_code == 422


# POST /api/contact empty name (whitespace) -> 400
def test_contact_empty_name(api):
    r = api.post(f"{BASE_URL}/api/contact", json={
        "name": "   ", "email": "t@e.com", "subject": "", "message": "msg"
    })
    assert r.status_code == 400


# POST /api/contact empty message -> 400
def test_contact_empty_message(api):
    r = api.post(f"{BASE_URL}/api/contact", json={
        "name": "TEST_x", "email": "t@e.com", "subject": "", "message": "  "
    })
    assert r.status_code == 400
