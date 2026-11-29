from datetime import date

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select, update
from sqlalchemy.ext.asyncio import AsyncSession

from app.db import get_db
from app.models import LearningPlan, Notification, User
from app.notify import notify
from app.security import current_user

router = APIRouter(prefix="/v1")


@router.get("/me/notifications")
async def list_notifications(user: User = Depends(current_user), db: AsyncSession = Depends(get_db)) -> dict:
    await _plan_day_ready(db, user)
    rows = list(
        await db.scalars(
            select(Notification).where(Notification.user_id == user.id).order_by(Notification.created_at.desc())
        )
    )
    return {
        "notifications": [
            {
                "id": row.id,
                "kind": row.kind,
                "title": row.title,
                "body": row.body,
                "read": row.read,
            }
            for row in rows
        ]
    }


@router.post("/me/notifications/read-all")
async def mark_all_read(user: User = Depends(current_user), db: AsyncSession = Depends(get_db)) -> dict:
    result = await db.execute(
        update(Notification)
        .where(Notification.user_id == user.id, Notification.read.is_(False))
        .values(read=True)
    )
    await db.commit()
    return {"updated": int(result.rowcount or 0)}


@router.post("/me/notifications/{notification_id}/read")
async def mark_read(
    notification_id: str,
    user: User = Depends(current_user),
    db: AsyncSession = Depends(get_db),
) -> dict:
    row = await db.get(Notification, notification_id)
    if row is None or row.user_id != user.id:
        raise HTTPException(status_code=404, detail="That notification is not yours")
    row.read = True
    await db.commit()
    return {"id": row.id, "read": True}


async def _plan_day_ready(db: AsyncSession, user: User) -> None:
    plan = await db.scalar(
        select(LearningPlan).where(LearningPlan.user_id == user.id, LearningPlan.active.is_(True))
    )
    if plan is None:
        return
    today = date.today().isoformat()
    for day in list((plan.body or {}).get("days") or []):
        if day.get("date") != today or day.get("completed") or day.get("kind") == "review":
            continue
        title = str(day.get("title") or "Today's plan")
        await notify(
            db,
            user_id=user.id,
            kind="plan_day",
            dedupe_key=f"plan-day:{today}",
            title=title,
            body="Today's plan day is ready.",
        )
        await db.commit()
        return
