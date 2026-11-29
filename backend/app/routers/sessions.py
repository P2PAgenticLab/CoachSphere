from datetime import date

from fastapi import APIRouter, Depends, HTTPException, Response
from pydantic import BaseModel, Field
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.db import get_db
from app.ics import render_session_ics
from app.models import Cohort, CohortSession, User
from app.security import current_user

router = APIRouter(prefix="/v1")


class SessionIn(BaseModel):
    title: str = Field(min_length=1, max_length=200)
    starts_on: date
    cohort_id: str = ""


@router.post("/mentor/sessions", status_code=201)
async def create_session(body: SessionIn, user: User = Depends(current_user), db: AsyncSession = Depends(get_db)) -> dict:
    if not user.is_mentor or not user.org_id:
        raise HTTPException(status_code=403, detail="Mentor only")
    cohort_id = body.cohort_id or user.cohort_id or ""
    cohort = await db.get(Cohort, cohort_id)
    if cohort is None or cohort.org_id != user.org_id:
        raise HTTPException(status_code=404, detail="Cohort not found")
    row = CohortSession(
        org_id=user.org_id,
        cohort_id=cohort.id,
        mentor_id=user.id,
        title=body.title.strip(),
        starts_on=body.starts_on,
    )
    db.add(row)
    await db.commit()
    await db.refresh(row)
    return {"id": row.id, "title": row.title, "startsOn": row.starts_on.isoformat()}


@router.get("/me/sessions")
async def my_sessions(user: User = Depends(current_user), db: AsyncSession = Depends(get_db)) -> dict:
    return {"sessions": await _session_rows(db, user)}


@router.get("/me/sessions.ics")
async def my_sessions_ics(user: User = Depends(current_user), db: AsyncSession = Depends(get_db)) -> Response:
    rows = await _session_rows(db, user)
    return Response(content=render_session_ics(rows), media_type="text/calendar")


async def _session_rows(db: AsyncSession, user: User) -> list[dict]:
    if not user.cohort_id:
        return []
    rows = list(
        await db.scalars(
            select(CohortSession)
            .where(CohortSession.cohort_id == user.cohort_id, CohortSession.org_id == user.org_id)
            .order_by(CohortSession.starts_on)
        )
    )
    return [{"id": row.id, "title": row.title, "startsOn": row.starts_on.isoformat()} for row in rows]
