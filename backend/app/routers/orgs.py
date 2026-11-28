import secrets

from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel, Field
from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.db import get_db
from app.models import Cohort, Invite, Organization, User
from app.security import current_admin

router = APIRouter(prefix="/v1")


class OrgIn(BaseModel):
    name: str = Field(min_length=1, max_length=120)
    slug: str = Field(min_length=1, max_length=80)
    seat_limit: int = Field(default=25, ge=1, le=500)


class CohortIn(BaseModel):
    name: str = Field(min_length=1, max_length=120)


class InviteIn(BaseModel):
    cohort_id: str
    make_admin: bool = False


async def membership_for_signup(db: AsyncSession, invite_token: str | None) -> tuple[str | None, str | None, bool]:
    if invite_token:
        invite = await db.get(Invite, invite_token)
        if invite is None:
            raise HTTPException(status_code=404, detail="That invite link is not valid")
        await _require_seat(db, invite.org_id)
        return invite.org_id, invite.cohort_id, invite.make_admin
    org = await db.scalar(select(Organization).where(Organization.slug == "p2p"))
    if org is None:
        return None, None, False
    cohort = await db.scalar(select(Cohort).where(Cohort.org_id == org.id))
    return org.id, cohort.id if cohort else None, False


@router.post("/orgs", status_code=201)
async def create_org(body: OrgIn, _: User = Depends(current_admin), db: AsyncSession = Depends(get_db)) -> dict:
    existing = await db.scalar(select(Organization).where(Organization.slug == body.slug.strip().lower()))
    if existing is not None:
        raise HTTPException(status_code=409, detail="That organization slug already exists")
    org = Organization(name=body.name.strip(), slug=body.slug.strip().lower(), seat_limit=body.seat_limit)
    db.add(org)
    await db.commit()
    await db.refresh(org)
    return {"id": org.id, "slug": org.slug, "name": org.name, "seatLimit": org.seat_limit}


@router.post("/orgs/{org_id}/cohorts", status_code=201)
async def create_cohort(
    org_id: str,
    body: CohortIn,
    _: User = Depends(current_admin),
    db: AsyncSession = Depends(get_db),
) -> dict:
    org = await db.get(Organization, org_id)
    if org is None:
        raise HTTPException(status_code=404, detail="Organization not found")
    cohort = Cohort(org_id=org.id, name=body.name.strip())
    db.add(cohort)
    await db.commit()
    await db.refresh(cohort)
    return {"id": cohort.id, "name": cohort.name, "orgId": org.id}


@router.post("/orgs/{org_id}/invites", status_code=201)
async def create_invite(
    org_id: str,
    body: InviteIn,
    _: User = Depends(current_admin),
    db: AsyncSession = Depends(get_db),
) -> dict:
    cohort = await db.get(Cohort, body.cohort_id)
    if cohort is None or cohort.org_id != org_id:
        raise HTTPException(status_code=404, detail="Cohort not found")
    await _require_seat(db, org_id)
    invite = Invite(token=secrets.token_urlsafe(18), org_id=org_id, cohort_id=cohort.id, make_admin=body.make_admin)
    db.add(invite)
    await db.commit()
    return {"token": invite.token, "path": f"/signup?invite={invite.token}"}


@router.get("/orgs/{org_id}/seats")
async def org_seats(org_id: str, _: User = Depends(current_admin), db: AsyncSession = Depends(get_db)) -> dict:
    org = await db.get(Organization, org_id)
    if org is None:
        raise HTTPException(status_code=404, detail="Organization not found")
    used = await _used_seats(db, org_id)
    remaining = None if org.seat_limit is None else max(0, org.seat_limit - used)
    return {"orgId": org.id, "limit": org.seat_limit, "used": used, "remaining": remaining}


async def _used_seats(db: AsyncSession, org_id: str) -> int:
    count = await db.scalar(select(func.count()).select_from(User).where(User.org_id == org_id))
    return int(count or 0)


async def _require_seat(db: AsyncSession, org_id: str) -> None:
    org = await db.get(Organization, org_id)
    if org is None or org.seat_limit is None:
        return
    if await _used_seats(db, org_id) >= org.seat_limit:
        raise HTTPException(status_code=409, detail="This organization has no seats left")
