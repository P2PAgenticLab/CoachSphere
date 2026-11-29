from fastapi import APIRouter, Depends, HTTPException, Query
from pydantic import BaseModel, Field
from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.content_import import parse_import, preview_of
from app.audit import record_audit
from app.db import get_db
from app.models import OrgLesson, User
from app.security import current_admin

router = APIRouter(prefix="/v1")


class ImportIn(BaseModel):
    format: str = Field(pattern="^(yaml|csv)$")
    document: str = Field(min_length=1)
    lesson_id: str | None = None
    title: str | None = None
    summary: str | None = None
    body: str | None = None


def _require_org(admin: User) -> str:
    if not admin.org_id:
        raise HTTPException(status_code=422, detail="An admin needs an organization before importing lessons")
    return admin.org_id


@router.post("/admin/content/preview")
async def preview_content(body: ImportIn, admin: User = Depends(current_admin)) -> dict:
    _require_org(admin)
    lesson, errors = parse_import(
        body.format,
        body.document,
        lesson_id=body.lesson_id,
        title=body.title,
        summary=body.summary,
        body=body.body,
    )
    return {"ok": not errors, "errors": errors, "preview": None if lesson is None else preview_of(lesson)}


@router.post("/admin/content/import", status_code=201)
async def import_content(
    body: ImportIn,
    admin: User = Depends(current_admin),
    db: AsyncSession = Depends(get_db),
) -> dict:
    org_id = _require_org(admin)
    lesson, errors = parse_import(
        body.format,
        body.document,
        lesson_id=body.lesson_id,
        title=body.title,
        summary=body.summary,
        body=body.body,
    )
    if errors or lesson is None:
        raise HTTPException(status_code=422, detail=errors or ["The lesson is not valid"])
    existing = await db.scalar(
        select(OrgLesson).where(OrgLesson.org_id == org_id, OrgLesson.lesson_id == lesson["id"])
    )
    if existing is not None:
        raise HTTPException(status_code=409, detail="This organization already has that lesson id")
    record = OrgLesson(
        org_id=org_id,
        lesson_id=lesson["id"],
        title=lesson["title"],
        summary=lesson["summary"],
        body=lesson["body"],
        quiz=lesson["quiz"],
        review_status="draft",
    )
    db.add(record)
    await record_audit(db, org_id=org_id, actor_email=admin.email, action="import", detail=record.lesson_id)
    await db.commit()
    return {"id": record.id, "lessonId": record.lesson_id, "title": record.title, "status": record.review_status}


@router.get("/admin/content")
async def list_content(
    admin: User = Depends(current_admin),
    db: AsyncSession = Depends(get_db),
    limit: int = Query(default=50, ge=1, le=100),
    offset: int = Query(default=0, ge=0),
) -> dict:
    org_id = _require_org(admin)
    where = OrgLesson.org_id == org_id
    total = int(await db.scalar(select(func.count()).select_from(OrgLesson).where(where)) or 0)
    rows = list(
        await db.scalars(
            select(OrgLesson).where(where).order_by(OrgLesson.lesson_id).limit(limit).offset(offset)
        )
    )
    return {
        "lessons": [
            {
                "id": row.id,
                "lessonId": row.lesson_id,
                "title": row.title,
                "summary": row.summary,
                "questionCount": len((row.quiz or {}).get("questions") or []),
                "status": row.review_status,
            }
            for row in rows
        ],
        "total": total,
        "limit": limit,
        "offset": offset,
    }


_NEXT_STATUS = {"draft": "reviewed", "reviewed": "published"}


class ReviewIn(BaseModel):
    status: str = Field(pattern="^(reviewed|published)$")


@router.get("/admin/content/queue")
async def content_queue(
    admin: User = Depends(current_admin),
    db: AsyncSession = Depends(get_db),
    status: str = Query(default="draft", pattern="^(draft|reviewed|published)$"),
) -> dict:
    org_id = _require_org(admin)
    rows = list(
        await db.scalars(
            select(OrgLesson)
            .where(OrgLesson.org_id == org_id, OrgLesson.review_status == status)
            .order_by(OrgLesson.lesson_id)
        )
    )
    return {
        "status": status,
        "lessons": [
            {"id": row.id, "lessonId": row.lesson_id, "title": row.title, "status": row.review_status}
            for row in rows
        ],
    }


@router.post("/admin/content/{record_id}/review")
async def review_content(
    record_id: str,
    body: ReviewIn,
    admin: User = Depends(current_admin),
    db: AsyncSession = Depends(get_db),
) -> dict:
    org_id = _require_org(admin)
    row = await db.scalar(select(OrgLesson).where(OrgLesson.org_id == org_id, OrgLesson.id == record_id))
    if row is None:
        raise HTTPException(status_code=404, detail="That lesson is not in this organization")
    if _NEXT_STATUS.get(row.review_status) != body.status:
        raise HTTPException(status_code=422, detail="A draft is reviewed before it is published")
    row.review_status = body.status
    await record_audit(db, org_id=org_id, actor_email=admin.email, action="review", detail=f"{row.lesson_id}:{body.status}")
    await db.commit()
    return {"id": row.id, "lessonId": row.lesson_id, "status": row.review_status}
