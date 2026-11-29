import secrets

import jwt
from fastapi import APIRouter, Depends, HTTPException, Response
from pydantic import BaseModel
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.config import get_settings
from app.db import get_db
from app.models import Cohort, Organization, User
from app.security import create_token, hash_password
from app.sso import (
    authorize_url,
    build_sso_state,
    domain_orgs,
    google_configured,
    microsoft_configured,
    profile_from_override,
    read_sso_state,
)

router = APIRouter(prefix="/v1")


class CallbackIn(BaseModel):
    code: str
    state: str


def _status() -> dict:
    settings = get_settings()
    return {
        "google": {"configured": google_configured(settings)},
        "microsoft": {"configured": microsoft_configured(settings)},
    }


@router.get("/auth/sso")
async def sso_status() -> dict:
    settings = get_settings()
    body = _status()
    if google_configured(settings):
        state = build_sso_state(settings, "google")
        body["google"]["authorizeUrl"] = authorize_url(settings, "google", state)
    if microsoft_configured(settings):
        state = build_sso_state(settings, "microsoft")
        body["microsoft"]["authorizeUrl"] = authorize_url(settings, "microsoft", state)
    return body


@router.post("/auth/sso/{provider}/callback")
async def sso_callback(
    provider: str,
    body: CallbackIn,
    response: Response,
    db: AsyncSession = Depends(get_db),
) -> dict:
    if provider not in {"google", "microsoft"}:
        raise HTTPException(status_code=404, detail="That sign-in provider is not available")
    settings = get_settings()
    configured = google_configured(settings) if provider == "google" else microsoft_configured(settings)
    if not configured:
        raise HTTPException(status_code=404, detail="That sign-in provider is not configured")
    try:
        read_sso_state(settings, body.state, provider)
    except jwt.PyJWTError as error:
        raise HTTPException(status_code=400, detail="Sign-in expired. Start again.") from error
    profile = profile_from_override()
    if profile is None:
        raise HTTPException(status_code=400, detail="The identity provider did not return a profile")
    email = profile["email"]
    if "@" not in email:
        raise HTTPException(status_code=400, detail="The identity provider did not return an email")
    domain = email.split("@", 1)[1]
    slug = domain_orgs(settings).get(domain)
    if slug is None:
        raise HTTPException(status_code=403, detail="That email domain is not allowed for this organization")
    org = await db.scalar(select(Organization).where(Organization.slug == slug))
    if org is None:
        raise HTTPException(status_code=404, detail="That organization is not set up")
    cohort = await db.scalar(select(Cohort).where(Cohort.org_id == org.id))
    user = await db.scalar(select(User).where(User.email == email))
    if user is None:
        user = User(
            email=email,
            password_hash=hash_password(secrets.token_urlsafe(24)),
            display_name=profile["name"][:80],
            is_admin=email in settings.admin_email_set,
            org_id=org.id,
            cohort_id=cohort.id if cohort else None,
        )
        db.add(user)
        await db.commit()
        await db.refresh(user)
    token = create_token(user)
    response.set_cookie("coachsphere_token", token, httponly=True, samesite="lax")
    return {"token": token, "user": {"email": user.email, "orgId": user.org_id}}
