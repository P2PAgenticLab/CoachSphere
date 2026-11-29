"""Promote the first administrator from ADMIN_BOOTSTRAP_EMAIL.

Production refuses the variable once any administrator already exists, so the
env var is removed after the first admin signs up.
"""

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.config import get_settings
from app.models import User


async def apply_bootstrap(session: AsyncSession) -> None:
    settings = get_settings()
    email = settings.admin_bootstrap_email.strip().lower()
    if not email:
        return
    admin = await session.scalar(select(User).where(User.is_admin.is_(True)))
    if admin is not None:
        if settings.env.lower() == "production":
            raise RuntimeError("ADMIN_BOOTSTRAP_EMAIL is refused when an admin already exists")
        return
    user = await session.scalar(select(User).where(User.email == email))
    if user is None or user.is_admin:
        return
    user.is_admin = True
    await session.commit()


async def bootstrap_makes_admin(session: AsyncSession, email: str) -> bool:
    settings = get_settings()
    target = settings.admin_bootstrap_email.strip().lower()
    if not target or email != target:
        return False
    admin = await session.scalar(select(User.id).where(User.is_admin.is_(True)))
    return admin is None
