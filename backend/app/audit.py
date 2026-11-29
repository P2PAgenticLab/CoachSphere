from sqlalchemy.ext.asyncio import AsyncSession

from app.models import AuditEvent


async def record_audit(db: AsyncSession, *, org_id: str | None, actor_email: str, action: str, detail: str) -> None:
    db.add(
        AuditEvent(
            org_id=org_id,
            actor_email=actor_email,
            action=action,
            detail=detail[:500],
        )
    )
