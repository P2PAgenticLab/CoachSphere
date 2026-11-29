from fastapi import APIRouter, Depends, HTTPException, Request
from pydantic import BaseModel, Field
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.auth_links import issue_link, reset_password, verify_email
from app.config import get_settings
from app.db import get_db
from app.models import User
from app.rate_limit import allow
from app.security import hash_password

router = APIRouter(prefix="/v1")


class EmailIn(BaseModel):
    email: str


class TokenIn(BaseModel):
    token: str = Field(min_length=10)


class ResetIn(BaseModel):
    token: str = Field(min_length=10)
    password: str = Field(min_length=8)


def _host(request: Request) -> str:
    return request.client.host if request.client else "unknown"


def _email(value: str) -> str:
    cleaned = value.strip().lower()
    if "@" not in cleaned or "." not in cleaned.split("@")[-1]:
        raise HTTPException(status_code=422, detail="Enter a valid email")
    return cleaned


@router.post("/auth/forgot")
async def forgot_password(body: EmailIn, request: Request, db: AsyncSession = Depends(get_db)) -> dict:
    settings = get_settings()
    if not allow(f"forgot:{_host(request)}", settings.auth_link_rate_limit):
        raise HTTPException(status_code=429, detail="Too many reset attempts. Wait a minute and try again.")
    payload: dict = {"ok": True}
    user = await db.scalar(select(User).where(User.email == _email(body.email)))
    if user is not None:
        link = await issue_link(db, user, "reset")
        if link:
            payload["devResetUrl"] = link
    return payload


@router.post("/auth/reset")
async def reset(body: ResetIn, request: Request, db: AsyncSession = Depends(get_db)) -> dict:
    settings = get_settings()
    if not allow(f"reset:{_host(request)}", settings.auth_link_rate_limit):
        raise HTTPException(status_code=429, detail="Too many reset attempts. Wait a minute and try again.")
    if not await reset_password(db, body.token, hash_password(body.password)):
        raise HTTPException(status_code=400, detail="That reset link is invalid or expired")
    return {"ok": True}


@router.post("/auth/verify-email")
async def verify(body: TokenIn, request: Request, db: AsyncSession = Depends(get_db)) -> dict:
    settings = get_settings()
    if not allow(f"verify:{_host(request)}", settings.auth_link_rate_limit):
        raise HTTPException(status_code=429, detail="Too many verification attempts. Wait a minute and try again.")
    if not await verify_email(db, body.token):
        raise HTTPException(status_code=400, detail="That verification link is invalid or expired")
    return {"ok": True}
