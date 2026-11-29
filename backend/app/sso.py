import secrets
from urllib.parse import urlencode

import jwt

from app.config import Settings

GOOGLE_AUTHORIZE = "https://accounts.google.com/o/oauth2/v2/auth"
MICROSOFT_AUTHORIZE = "https://login.microsoftonline.com/{tenant}/oauth2/v2.0/authorize"

_profile: dict | None = None


def set_sso_profile(profile: dict | None) -> None:
    global _profile
    _profile = profile


def google_configured(settings: Settings) -> bool:
    return bool(settings.google_oidc_client_id.strip() and settings.google_oidc_client_secret.strip())


def microsoft_configured(settings: Settings) -> bool:
    return bool(settings.microsoft_oidc_client_id.strip() and settings.microsoft_oidc_client_secret.strip())


def domain_orgs(settings: Settings) -> dict[str, str]:
    mapping: dict[str, str] = {}
    for item in settings.sso_domain_orgs.split(","):
        if "=" not in item:
            continue
        domain, slug = item.split("=", 1)
        domain = domain.strip().lower()
        slug = slug.strip().lower()
        if domain and slug:
            mapping[domain] = slug
    return mapping


def build_sso_state(settings: Settings, provider: str) -> str:
    return jwt.encode(
        {"purpose": f"sso-{provider}", "nonce": secrets.token_urlsafe(8)},
        settings.jwt_secret,
        algorithm="HS256",
    )


def read_sso_state(settings: Settings, state: str, provider: str) -> None:
    payload = jwt.decode(state, settings.jwt_secret, algorithms=["HS256"])
    if payload.get("purpose") != f"sso-{provider}":
        raise jwt.InvalidTokenError("state")


def authorize_url(settings: Settings, provider: str, state: str) -> str:
    redirect = settings.linkedin_redirect_uri
    if provider == "google":
        query = urlencode(
            {
                "response_type": "code",
                "client_id": settings.google_oidc_client_id,
                "redirect_uri": redirect,
                "scope": "openid email profile",
                "state": state,
            }
        )
        return f"{GOOGLE_AUTHORIZE}?{query}"
    tenant = settings.microsoft_oidc_tenant.strip() or "common"
    query = urlencode(
        {
            "response_type": "code",
            "client_id": settings.microsoft_oidc_client_id,
            "redirect_uri": redirect,
            "scope": "openid email profile",
            "state": state,
        }
    )
    return MICROSOFT_AUTHORIZE.format(tenant=tenant) + "?" + query


def profile_from_override() -> dict | None:
    if _profile is None:
        return None
    return {
        "sub": str(_profile.get("sub") or ""),
        "name": str(_profile.get("name") or "Learner"),
        "email": str(_profile.get("email") or "").strip().lower(),
    }
