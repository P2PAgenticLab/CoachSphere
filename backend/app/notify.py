from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models import Notification


async def notify(
    db: AsyncSession,
    *,
    user_id: str,
    kind: str,
    dedupe_key: str,
    title: str,
    body: str,
) -> Notification:
    existing = await db.scalar(
        select(Notification).where(Notification.user_id == user_id, Notification.dedupe_key == dedupe_key)
    )
    if existing is not None:
        return existing
    row = Notification(user_id=user_id, kind=kind, dedupe_key=dedupe_key, title=title, body=body, read=False)
    db.add(row)
    return row
