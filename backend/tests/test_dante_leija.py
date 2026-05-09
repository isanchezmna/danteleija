import os
import pytest
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL", "https://bienestar-laboral.preview.emergentagent.com").rstrip("/")
API = f"{BASE_URL}/api"


@pytest.fixture
def s():
    sess = requests.Session()
    sess.headers.update({"Content-Type": "application/json"})
    return sess


def test_root(s):
    r = s.get(f"{API}/")
    assert r.status_code == 200
    d = r.json()
    assert d.get("status") == "ok"


def test_create_contact_persona(s):
    payload = {"name": "TEST_Juan", "email": "test_juan@example.com", "audience": "persona", "modality": "online", "phone": "+5281", "message": "hola"}
    r = s.post(f"{API}/contact", json=payload)
    assert r.status_code == 200
    d = r.json()
    assert d["name"] == payload["name"]
    assert d["email"] == payload["email"]
    assert d["audience"] == "persona"
    assert "id" in d and "_id" not in d
    # GET list
    r2 = s.get(f"{API}/contact")
    assert r2.status_code == 200
    items = r2.json()
    assert any(i["id"] == d["id"] for i in items)
    for it in items:
        assert "_id" not in it


def test_create_contact_empresa(s):
    payload = {"name": "TEST_Empresa", "email": "test_emp@example.com", "audience": "empresa"}
    r = s.post(f"{API}/contact", json=payload)
    assert r.status_code == 200
    assert r.json()["audience"] == "empresa"


def test_contact_invalid_email(s):
    r = s.post(f"{API}/contact", json={"name": "X", "email": "not-an-email", "audience": "persona"})
    assert r.status_code == 422


def test_contact_invalid_audience(s):
    r = s.post(f"{API}/contact", json={"name": "X", "email": "x@y.com", "audience": "other"})
    assert r.status_code == 422


def test_contact_missing_name(s):
    r = s.post(f"{API}/contact", json={"email": "x@y.com", "audience": "persona"})
    assert r.status_code == 422


def test_create_lead(s):
    payload = {"name": "TEST_Lead", "email": "test_lead@example.com", "company": "ACME", "role": "CEO"}
    r = s.post(f"{API}/lead", json=payload)
    assert r.status_code == 200
    d = r.json()
    assert d["name"] == payload["name"]
    assert d["resource"] == "libro_juntas_efectivas"
    assert "id" in d and "_id" not in d
    r2 = s.get(f"{API}/lead")
    assert r2.status_code == 200
    items = r2.json()
    assert any(i["id"] == d["id"] for i in items)
    for it in items:
        assert "_id" not in it


def test_lead_invalid_email(s):
    r = s.post(f"{API}/lead", json={"name": "X", "email": "bad"})
    assert r.status_code == 422


def test_contact_sorted_desc(s):
    r = s.get(f"{API}/contact")
    assert r.status_code == 200
    items = r.json()
    if len(items) >= 2:
        # created_at should be desc
        assert items[0]["created_at"] >= items[-1]["created_at"]
