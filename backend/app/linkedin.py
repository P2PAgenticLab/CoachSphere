import secrets
from urllib.parse import urlencode

import httpx
import jwt

from app.config import Settings

AUTHORIZE_URL = "https://www.linkedin.com/oauth/v2/authorization"
TOKEN_URL = "https://www.linkedin.com/oauth/v2/accessToken"
USERINFO_URL = "https://api.linkedin.com/v2/userinfo"
SCOPES = "openid profile email"


def linkedin_configured(settings: Settings) -> bool:
    return bool(settings.linkedin_client_id.strip() and settings.linkedin_client_secret.strip())


def build_state(settings: Settings) -> str:
    return jwt.encode(
        {"purpose": "linkedin", "nonce": secrets.token_urlsafe(8)},
        settings.jwt_secret,
        algorithm="HS256",
    )


def read_state(settings: Settings, state: str) -> None:
    payload = jwt.decode(state, settings.jwt_secret, algorithms=["HS256"])
    if payload.get("purpose") != "linkedin":
        raise jwt.InvalidTokenError("state")


def authorize_url(settings: Settings, state: str) -> str:
    query = urlencode(
        {
            "response_type": "code",
            "client_id": settings.linkedin_client_id,
            "redirect_uri": settings.linkedin_redirect_uri,
            "state": state,
            "scope": SCOPES,
        }
    )
    return f"{AUTHORIZE_URL}?{query}"


async def fetch_basic_profile(settings: Settings, code: str, client: httpx.AsyncClient) -> dict:
    token_response = await client.post(
        TOKEN_URL,
        data={
            "grant_type": "authorization_code",
            "code": code,
            "redirect_uri": settings.linkedin_redirect_uri,
            "client_id": settings.linkedin_client_id,
            "client_secret": settings.linkedin_client_secret,
        },
        headers={"Content-Type": "application/x-www-form-urlencoded"},
    )
    token_response.raise_for_status()
    access_token = token_response.json()["access_token"]
    profile_response = await client.get(USERINFO_URL, headers={"Authorization": f"Bearer {access_token}"})
    profile_response.raise_for_status()
    profile = profile_response.json()
    return {
        "sub": profile.get("sub", ""),
        "name": profile.get("name") or profile.get("given_name") or "Learner",
        "email": profile.get("email", ""),
        "picture": profile.get("picture", ""),
    }
