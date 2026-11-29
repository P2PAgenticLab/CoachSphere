import os

from app.config import get_settings
from app.sso import build_sso_state, set_sso_profile
from tests.conftest import signup


async def test_sso_is_off_until_configured_and_then_joins_the_mapped_org(client):
    off = await client.get("/v1/auth/sso")
    assert off.json()["google"]["configured"] is False
    assert off.json()["microsoft"]["configured"] is False
    missing = await client.post("/v1/auth/sso/google/callback", json={"code": "x", "state": "y"})
    assert missing.status_code == 404

    os.environ["GOOGLE_OIDC_CLIENT_ID"] = "google-client"
    os.environ["GOOGLE_OIDC_CLIENT_SECRET"] = "google-secret"
    os.environ["SSO_DOMAIN_ORGS"] = "client.example=harbor-sso"
    get_settings.cache_clear()
    try:
        owner = await signup(client, "org-admin@p2psofttek.com", name="Org Admin")
        headers = {"Authorization": f"Bearer {owner['token']}"}
        created = await client.post("/v1/orgs", headers=headers, json={"name": "Harbor", "slug": "harbor-sso", "seat_limit": 10})
        assert created.status_code == 201, created.text
        org_id = created.json()["id"]
        cohort = await client.post(f"/v1/orgs/{org_id}/cohorts", headers=headers, json={"name": "Team"})
        assert cohort.status_code == 201, cohort.text
        status = await client.get("/v1/auth/sso")
        assert status.json()["google"]["configured"] is True
        assert "accounts.google.com" in status.json()["google"]["authorizeUrl"]
        settings = get_settings()
        state = build_sso_state(settings, "google")
        set_sso_profile({"sub": "g-1", "name": "Ada", "email": "ada@client.example"})
        joined = await client.post("/v1/auth/sso/google/callback", json={"code": "demo", "state": state})
        assert joined.status_code == 200, joined.text
        assert joined.json()["user"]["orgId"] == org_id
        set_sso_profile({"sub": "g-2", "name": "Out", "email": "out@other.example"})
        state = build_sso_state(settings, "google")
        refused = await client.post("/v1/auth/sso/google/callback", json={"code": "demo", "state": state})
        assert refused.status_code == 403
    finally:
        set_sso_profile(None)
        os.environ.pop("GOOGLE_OIDC_CLIENT_ID", None)
        os.environ.pop("GOOGLE_OIDC_CLIENT_SECRET", None)
        os.environ.pop("SSO_DOMAIN_ORGS", None)
        get_settings.cache_clear()
