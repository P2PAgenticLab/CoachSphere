import pytest

from app.config import get_settings
from app.db import _sessionmaker
from app.rate_limit import reset
from app.seed import DEMO_PASSWORD, seed_demo
from tests.conftest import signup


@pytest.fixture(autouse=True)
def _reset_limits():
    reset()
    get_settings.cache_clear()
    yield
    reset()
    get_settings.cache_clear()


async def test_security_headers_and_login_rate_limit(client, monkeypatch):
    monkeypatch.setenv("LOGIN_RATE_LIMIT", "2")
    get_settings.cache_clear()
    health = await client.get("/healthz")
    assert health.headers["x-content-type-options"] == "nosniff"
    assert health.headers["x-frame-options"] == "DENY"
    assert health.headers["referrer-policy"] == "no-referrer"
    for _ in range(2):
        attempt = await client.post(
            "/v1/auth/login",
            json={"email": "nobody@p2psofttek.com", "password": "not-the-one"},
        )
        assert attempt.status_code == 401
    blocked = await client.post(
        "/v1/auth/login",
        json={"email": "nobody@p2psofttek.com", "password": "not-the-one"},
    )
    assert blocked.status_code == 429
    assert blocked.headers["retry-after"] == "60"


async def test_production_refuses_demo_seed_and_demo_password(client, monkeypatch):
    monkeypatch.setenv("ENV", "production")
    get_settings.cache_clear()
    assert _sessionmaker is not None
    with pytest.raises(RuntimeError, match="SEED_DEMO is refused"):
        async with _sessionmaker() as session:
            await seed_demo(session)
    created = await signup(client, "prod-demo@p2psofttek.com", password=DEMO_PASSWORD, name="Demo")
    assert created["token"]
    refused = await client.post(
        "/v1/auth/login",
        json={"email": "prod-demo@p2psofttek.com", "password": DEMO_PASSWORD},
    )
    assert refused.status_code == 401
