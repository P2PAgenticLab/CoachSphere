import httpx
import pytest

from app.config import get_settings
from app.linkedin import authorize_url, build_state, fetch_basic_profile, linkedin_configured


@pytest.fixture(autouse=True)
def _clear_settings():
    get_settings.cache_clear()
    yield
    get_settings.cache_clear()


async def test_linkedin_start_is_demo_safe_when_unset(client, monkeypatch):
    monkeypatch.delenv("LINKEDIN_CLIENT_ID", raising=False)
    monkeypatch.delenv("LINKEDIN_CLIENT_SECRET", raising=False)
    get_settings.cache_clear()
    response = await client.get("/v1/auth/linkedin")
    assert response.status_code == 200
    body = response.json()
    assert body["configured"] is False
    assert "Paste your profile" in body["message"]
    assert "authorizeUrl" not in body


async def test_linkedin_start_builds_an_oidc_url(client, monkeypatch):
    monkeypatch.setenv("LINKEDIN_CLIENT_ID", "client-123")
    monkeypatch.setenv("LINKEDIN_CLIENT_SECRET", "secret-456")
    monkeypatch.setenv("LINKEDIN_REDIRECT_URI", "http://127.0.0.1:3000/login")
    get_settings.cache_clear()
    response = await client.get("/v1/auth/linkedin")
    assert response.status_code == 200
    body = response.json()
    assert body["configured"] is True
    assert "client_id=client-123" in body["authorizeUrl"]
    assert "scope=openid+profile+email" in body["authorizeUrl"] or "scope=openid%20profile%20email" in body["authorizeUrl"]
    assert body["authorizeUrl"].startswith("https://www.linkedin.com/oauth/v2/authorization")


async def test_linkedin_callback_creates_a_learner_from_the_basic_profile(client, monkeypatch):
    monkeypatch.setenv("LINKEDIN_CLIENT_ID", "client-123")
    monkeypatch.setenv("LINKEDIN_CLIENT_SECRET", "secret-456")
    monkeypatch.setenv("LINKEDIN_REDIRECT_URI", "http://127.0.0.1:3000/login")
    get_settings.cache_clear()
    settings = get_settings()
    state = build_state(settings)

    def handler(request: httpx.Request) -> httpx.Response:
        if request.url.path.endswith("/accessToken"):
            return httpx.Response(200, json={"access_token": "token-1"})
        assert request.headers["Authorization"] == "Bearer token-1"
        return httpx.Response(
            200,
            json={"sub": "li-1", "name": "Ada Lovelace", "email": "ada.li@p2psofttek.com", "picture": "https://example.com/ada.png"},
        )

    profile = await fetch_basic_profile(settings, "code-1", httpx.AsyncClient(transport=httpx.MockTransport(handler)))
    assert profile == {
        "sub": "li-1",
        "name": "Ada Lovelace",
        "email": "ada.li@p2psofttek.com",
        "picture": "https://example.com/ada.png",
    }
    assert set(profile) == {"sub", "name", "email", "picture"}

    async def fake_fetch(current, code, http):
        assert code == "code-1"
        assert linkedin_configured(current)
        return profile

    monkeypatch.setattr("app.routers.accounts.fetch_basic_profile", fake_fetch)
    created = await client.post("/v1/auth/linkedin/callback", json={"code": "code-1", "state": state})
    assert created.status_code == 200, created.text
    body = created.json()
    assert body["user"]["email"] == "ada.li@p2psofttek.com"
    assert body["user"]["displayName"] == "Ada Lovelace"
    assert body["picture"] == "https://example.com/ada.png"
    assert body["token"]

    again = await client.post("/v1/auth/linkedin/callback", json={"code": "code-1", "state": build_state(get_settings())})
    assert again.status_code == 200
    assert again.json()["user"]["email"] == "ada.li@p2psofttek.com"


def test_authorize_url_uses_the_configured_redirect():
    settings = get_settings()
    url = authorize_url(settings, "state-1")
    assert "redirect_uri=" in url
