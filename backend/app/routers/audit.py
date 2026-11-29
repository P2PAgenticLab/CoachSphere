from fastapi import APIRouter, Depends
from fastapi.responses import Response
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.db import get_db
from app.models import AuditEvent, User
from app.security import current_admin

router = APIRouter(prefix="/v1")


def _rows(events: list[AuditEvent]) -> list[dict]:
    return [
        {
            "id": event.id,
            "actor": event.actor_email,
            "action": event.action,
            "detail": event.detail,
            "createdAt": event.created_at.isoformat() if event.created_at else "",
        }
        for event in events
    ]


async def _events(db: AsyncSession, org_id: str | None) -> list[AuditEvent]:
    query = select(AuditEvent).order_by(AuditEvent.created_at.desc())
    if org_id:
        query = query.where(AuditEvent.org_id == org_id)
    return list(await db.scalars(query))


@router.get("/admin/audit")
async def audit_log(admin: User = Depends(current_admin), db: AsyncSession = Depends(get_db)) -> dict:
    events = await _events(db, admin.org_id)
    return {"events": _rows(events)}


@router.get("/admin/audit.csv")
async def audit_csv(admin: User = Depends(current_admin), db: AsyncSession = Depends(get_db)) -> Response:
    lines = ["time,actor,action,detail"]
    for event in await _events(db, admin.org_id):
        detail = event.detail.replace('"', "'")
        lines.append(f"{event.created_at.isoformat() if event.created_at else ''},{event.actor_email},{event.action},\"{detail}\"")
    return Response(
        content="\n".join(lines) + "\n",
        media_type="text/csv",
        headers={"Content-Disposition": "attachment; filename=audit.csv"},
    )
