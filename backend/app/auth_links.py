"""One-time email verification and password reset links.

SMTP stays off when SMTP_HOST is empty. Outside production the link is logged
and returned to the caller. Production never puts the raw token in the response.
"""

from __future__ import annotations

import hashlib
import logging
import secrets
import smtplib
from datetime import datetime, timedelta, timezone
from email.message import EmailMessage

from sqlalchemy import select, update
from sqlalchemy.ext.asyncio import AsyncSession

from app.config import Settings, get_settings
from app.models import AuthToken, User

logger = logging.getLogger("coachsphere.auth")


def _hash(raw: str) -> str:
    return hashlib.sha256(raw.encode()).hexdigest()


def _aware(value: datetime) -> datetime:
    if value.tzinfo is None:
        return value.replace(tzinfo=timezone.utc)
    return value


def _deliver(settings: Settings, *, to: str, subject: str, link: str) -> str | None:
    if not settings.smtp_host.strip():
        if settings.env.lower() != "production":
            logger.info("%s for %s: %s", subject, to, link)
            return link
        logger.warning("SMTP is not configured; %s was not sent to %s", subject, to)
        return None
    message = EmailMessage()
    message["From"] = settings.smtp_from or settings.smtp_username or "coachsphere@localhost"
    message["To"] = to
    message["Subject"] = subject
    message.set_content(f"{subject}\n\n{link}\n")
    try:
        with smtplib.SMTP(settings.smtp_host, settings.smtp_port, timeout=20) as client:
            client.starttls()
            if settings.smtp_username:
                client.login(settings.smtp_username, settings.smtp_password)
            client.send_message(message)
    except OSError:
        logger.exception("SMTP send failed for %s", to)
        if settings.env.lower() != "production":
            logger.info("%s for %s: %s", subject, to, link)
            return link
    return None


async def issue_link(db: AsyncSession, user: User, purpose: str) -> str | None:
    settings = get_settings()
    hours = 1 if purpose == "reset" else 24
    raw = secrets.token_urlsafe(32)
    now = datetime.now(timezone.utc)
    previous = list(
        await db.scalars(
            select(AuthToken).where(
                AuthToken.user_id == user.id,
                AuthToken.purpose == purpose,
                AuthToken.used_at.is_(None),
            )
        )
    )
    for row in previous:
        row.used_at = now
    db.add(
        AuthToken(
            user_id=user.id,
            purpose=purpose,
            token_hash=_hash(raw),
            expires_at=now + timedelta(hours=hours),
        )
    )
    await db.commit()
    path = "/reset" if purpose == "reset" else "/verify-email"
    link = f"{path}?token={raw}"
    subject = "Reset your CoachSphere password" if purpose == "reset" else "Verify your CoachSphere email"
    return _deliver(settings, to=user.email, subject=subject, link=link)


async def _take(db: AsyncSession, raw: str, purpose: str) -> User | None:
    now = datetime.now(timezone.utc)
    token = await db.scalar(select(AuthToken).where(AuthToken.token_hash == _hash(raw), AuthToken.purpose == purpose))
    if token is None or token.used_at is not None:
        return None
    if _aware(token.expires_at) < now:
        return None
    claimed = await db.execute(
        update(AuthToken).where(AuthToken.id == token.id, AuthToken.used_at.is_(None)).values(used_at=now)
    )
    if claimed.rowcount != 1:
        await db.rollback()
        return None
    user = await db.get(User, token.user_id)
    if user is None:
        await db.rollback()
        return None
    return user


async def verify_email(db: AsyncSession, raw: str) -> bool:
    user = await _take(db, raw, "verify")
    if user is None:
        return False
    user.email_verified = True
    await db.commit()
    return True


async def reset_password(db: AsyncSession, raw: str, password_hash: str) -> bool:
    user = await _take(db, raw, "reset")
    if user is None:
        return False
    user.password_hash = password_hash
    await db.commit()
    return True
