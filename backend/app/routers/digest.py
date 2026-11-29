from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.config import get_settings
from app.db import get_db
from app.digest import render_digest
from app.models import MentorAssignment, User
from app.reminders import deliver_digest
from app.routers.accounts import _dashboard_for, _learner_page
from app.security import current_admin, current_user

router = APIRouter(prefix="/v1")


async def _rows_for(db: AsyncSession, users: list[User]) -> list[dict]:
    rows = []
    for user in users:
        dashboard = await _dashboard_for(user, db)
        rows.append(
            {
                "email": user.email,
                "displayName": user.display_name,
                "percentComplete": dashboard["percentComplete"],
                "streak": dashboard["streak"],
            }
        )
    return rows


@router.get("/admin/digest")
async def admin_digest(admin: User = Depends(current_admin), db: AsyncSession = Depends(get_db)) -> dict:
    rows, _total = await _learner_page(db, admin.org_id, limit=10_000, offset=0)
    text = render_digest("Weekly progress for your organization", rows)
    return {"text": text, "learners": len(rows)}


@router.post("/admin/digest/email")
async def email_admin_digest(admin: User = Depends(current_admin), db: AsyncSession = Depends(get_db)) -> dict:
    rows, _total = await _learner_page(db, admin.org_id, limit=10_000, offset=0)
    text = render_digest("Weekly progress for your organization", rows)
    result = deliver_digest(get_settings(), to=admin.email, body=text)
    return result


@router.get("/mentor/digest")
async def mentor_digest(user: User = Depends(current_user), db: AsyncSession = Depends(get_db)) -> dict:
    if not user.is_mentor:
        raise HTTPException(status_code=403, detail="Mentor only")
    assigned = list(
        await db.scalars(
            select(MentorAssignment).where(
                MentorAssignment.mentor_id == user.id,
                MentorAssignment.org_id == user.org_id,
            )
        )
    )
    people = []
    for row in assigned:
        person = await db.get(User, row.learner_id)
        if person is not None and person.org_id == user.org_id:
            people.append(person)
    rows = await _rows_for(db, people)
    text = render_digest("Weekly progress for your learners", rows)
    return {"text": text, "learners": len(rows)}
