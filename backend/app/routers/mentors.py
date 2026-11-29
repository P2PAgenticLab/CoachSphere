from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel, Field
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.audit import record_audit
from app.db import get_db
from app.models import MentorAssignment, MentorComment, MentorGrade, User
from app.notify import notify
from app.security import current_admin, current_user

router = APIRouter(prefix="/v1")


class MentorIn(BaseModel):
    email: str


class AssignmentIn(BaseModel):
    mentor_email: str
    learner_email: str


class CommentIn(BaseModel):
    learner_email: str
    target: str = Field(pattern="^(plan|capstone)$")
    body: str = Field(min_length=1, max_length=2000)


class GradeIn(BaseModel):
    learner_email: str
    target: str = Field(pattern="^(capstone|interview)$")
    target_id: str = Field(min_length=1, max_length=80)
    situation: str = Field(min_length=1, max_length=300)
    task: str = Field(min_length=1, max_length=300)
    action: str = Field(min_length=1, max_length=300)
    result: str = Field(min_length=1, max_length=300)
    comment: str = Field(min_length=1, max_length=2000)


def _same_org(actor: User, other: User) -> bool:
    return bool(actor.org_id) and actor.org_id == other.org_id


async def _by_email(db: AsyncSession, email: str) -> User | None:
    return await db.scalar(select(User).where(User.email == email.strip().lower()))


@router.post("/admin/mentors")
async def grant_mentor(body: MentorIn, admin: User = Depends(current_admin), db: AsyncSession = Depends(get_db)) -> dict:
    person = await _by_email(db, body.email)
    if person is None or not _same_org(admin, person):
        raise HTTPException(status_code=404, detail="That person is not in your organization")
    person.is_mentor = True
    await record_audit(db, org_id=admin.org_id, actor_email=admin.email, action="role", detail=f"mentor {person.email}")
    await db.commit()
    return {"email": person.email, "isMentor": True}


@router.post("/admin/assignments", status_code=201)
async def assign_mentor(
    body: AssignmentIn,
    admin: User = Depends(current_admin),
    db: AsyncSession = Depends(get_db),
) -> dict:
    mentor = await _by_email(db, body.mentor_email)
    learner = await _by_email(db, body.learner_email)
    if mentor is None or learner is None or not mentor.is_mentor:
        raise HTTPException(status_code=404, detail="Mentor or learner was not found")
    if not _same_org(admin, mentor) or not _same_org(admin, learner):
        raise HTTPException(status_code=403, detail="Mentors and learners must stay in your organization")
    existing = await db.scalar(
        select(MentorAssignment).where(
            MentorAssignment.mentor_id == mentor.id,
            MentorAssignment.learner_id == learner.id,
        )
    )
    if existing is None:
        db.add(MentorAssignment(org_id=admin.org_id, mentor_id=mentor.id, learner_id=learner.id))
        await db.commit()
    return {"mentor": mentor.email, "learner": learner.email}


@router.get("/mentor/learners")
async def mentor_learners(user: User = Depends(current_user), db: AsyncSession = Depends(get_db)) -> dict:
    if not user.is_mentor:
        raise HTTPException(status_code=403, detail="Mentor only")
    rows = list(
        await db.scalars(
            select(MentorAssignment).where(
                MentorAssignment.mentor_id == user.id,
                MentorAssignment.org_id == user.org_id,
            )
        )
    )
    learners = []
    for row in rows:
        person = await db.get(User, row.learner_id)
        if person is None or person.org_id != user.org_id:
            continue
        learners.append({"email": person.email, "displayName": person.display_name})
    return {"learners": learners}


@router.post("/mentor/comments", status_code=201)
async def comment(body: CommentIn, user: User = Depends(current_user), db: AsyncSession = Depends(get_db)) -> dict:
    if not user.is_mentor:
        raise HTTPException(status_code=403, detail="Mentor only")
    learner = await _by_email(db, body.learner_email)
    if learner is None or not _same_org(user, learner):
        raise HTTPException(status_code=404, detail="That learner is not in your organization")
    assigned = await db.scalar(
        select(MentorAssignment).where(
            MentorAssignment.mentor_id == user.id,
            MentorAssignment.learner_id == learner.id,
            MentorAssignment.org_id == user.org_id,
        )
    )
    if assigned is None:
        raise HTTPException(status_code=403, detail="That learner is not assigned to you")
    note = MentorComment(
        org_id=user.org_id,
        mentor_id=user.id,
        learner_id=learner.id,
        target=body.target,
        body=body.body.strip(),
    )
    db.add(note)
    await db.flush()
    await notify(
        db,
        user_id=learner.id,
        kind="mentor_comment",
        dedupe_key=f"mentor-comment:{note.id}",
        title="Mentor comment",
        body=note.body[:500],
    )
    await db.commit()
    return {"id": note.id, "target": note.target}


@router.post("/mentor/grades", status_code=201)
async def grade(body: GradeIn, user: User = Depends(current_user), db: AsyncSession = Depends(get_db)) -> dict:
    if not user.is_mentor:
        raise HTTPException(status_code=403, detail="Mentor only")
    learner = await _by_email(db, body.learner_email)
    if learner is None or not _same_org(user, learner):
        raise HTTPException(status_code=404, detail="That learner is not in your organization")
    assigned = await db.scalar(
        select(MentorAssignment).where(
            MentorAssignment.mentor_id == user.id,
            MentorAssignment.learner_id == learner.id,
            MentorAssignment.org_id == user.org_id,
        )
    )
    if assigned is None:
        raise HTTPException(status_code=403, detail="That learner is not assigned to you")
    record = MentorGrade(
        org_id=user.org_id,
        mentor_id=user.id,
        learner_id=learner.id,
        target=body.target,
        target_id=body.target_id.strip(),
        situation=body.situation.strip(),
        task=body.task.strip(),
        action=body.action.strip(),
        result=body.result.strip(),
        comment=body.comment.strip(),
    )
    db.add(record)
    await db.flush()
    await notify(
        db,
        user_id=learner.id,
        kind="mentor",
        dedupe_key=f"grade:{record.target}:{record.target_id}",
        title="Mentor grade",
        body=record.comment,
    )
    await db.commit()
    return {"id": record.id, "target": record.target, "comment": record.comment}
