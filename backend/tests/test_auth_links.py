import pytest

from app.config import get_settings
from tests.conftest import signup


@pytest.fixture(autouse=True)
def _clear_settings():
    get_settings.cache_clear()
    yield
    get_settings.cache_clear()


def _token(url: str) -> str:
    return url.split("token=", 1)[1]


async def test_dev_verification_and_reset_links_are_single_use(client):
    created = await signup(client, "verify-dev@p2psofttek.com", name="Verify")
    link = created["devVerificationUrl"]
    assert link.startswith("/verify-email?token=")
    verified = await client.post("/v1/auth/verify-email", json={"token": _token(link)})
    assert verified.status_code == 200, verified.text
    again = await client.post("/v1/auth/verify-email", json={"token": _token(link)})
    assert again.status_code == 400

    missing = await client.post("/v1/auth/forgot", json={"email": "nobody@p2psofttek.com"})
    assert missing.status_code == 200
    assert "devResetUrl" not in missing.json()

    forgot = await client.post("/v1/auth/forgot", json={"email": "verify-dev@p2psofttek.com"})
    assert forgot.status_code == 200, forgot.text
    reset_link = forgot.json()["devResetUrl"]
    assert reset_link.startswith("/reset?token=")
    updated = await client.post(
        "/v1/auth/reset",
        json={"token": _token(reset_link), "password": "another-secret"},
    )
    assert updated.status_code == 200, updated.text
    reused = await client.post(
        "/v1/auth/reset",
        json={"token": _token(reset_link), "password": "another-secret"},
    )
    assert reused.status_code == 400
    old = await client.post(
        "/v1/auth/login",
        json={"email": "verify-dev@p2psofttek.com", "password": "super-secret"},
    )
    assert old.status_code == 401
    fresh = await client.post(
        "/v1/auth/login",
        json={"email": "verify-dev@p2psofttek.com", "password": "another-secret"},
    )
    assert fresh.status_code == 200, fresh.text


async def test_production_hides_links_and_blocks_unverified_login(client, monkeypatch):
    monkeypatch.setenv("ENV", "production")
    get_settings.cache_clear()
    created = await signup(client, "verify-prod@p2psofttek.com", password="learner-secret", name="Prod")
    assert "devVerificationUrl" not in created
    refused = await client.post(
        "/v1/auth/login",
        json={"email": "verify-prod@p2psofttek.com", "password": "learner-secret"},
    )
    assert refused.status_code == 403
    forgot = await client.post("/v1/auth/forgot", json={"email": "verify-prod@p2psofttek.com"})
    assert forgot.status_code == 200
    assert forgot.json() == {"ok": True}
