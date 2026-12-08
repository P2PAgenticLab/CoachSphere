from datetime import datetime, timedelta, timezone

from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel, Field
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.assessments import get_assessment, list_assessments, public_questions, score_answers
from app.db import get_db
from app.models import AssessmentAttempt, User
from app.security import current_admin, current_user

router = APIRouter(prefix="/v1")


class SubmitIn(BaseModel):
    attempt_id: str
    answers: dict[str, str] = Field(default_factory=dict)


def _as_utc(value: datetime) -> datetime:
    """SQLite hands back naive datetimes; every stamp here is UTC."""
    return value if value.tzinfo is not None else value.replace(tzinfo=timezone.utc)


def _deadline(attempt: AssessmentAttempt, assessment: dict) -> datetime:
    return _as_utc(attempt.started_at) + timedelta(minutes=assessment["timeLimitMinutes"])


def _attempt_summary(attempt: AssessmentAttempt) -> dict:
    return {
        "id": attempt.id,
        "status": "submitted" if attempt.submitted_at is not None else "in_progress",
        "startedAt": _as_utc(attempt.started_at).isoformat(),
        "submittedAt": None if attempt.submitted_at is None else _as_utc(attempt.submitted_at).isoformat(),
        "scorePercent": attempt.score_percent,
        "passed": attempt.passed,
        "late": attempt.late,
    }


@router.get("/assessments")
async def get_assessments(
    user: User = Depends(current_user),
    db: AsyncSession = Depends(get_db),
) -> dict:
    attempts = list(
        await db.scalars(
            select(AssessmentAttempt)
            .where(AssessmentAttempt.user_id == user.id)
            .order_by(AssessmentAttempt.started_at.desc())
        )
    )
    latest: dict[str, AssessmentAttempt] = {}
    for attempt in attempts:
        latest.setdefault(attempt.assessment_id, attempt)
    items = []
    for assessment in list_assessments():
        item = {
            "id": assessment["id"],
            "role": assessment["role"],
            "title": assessment["title"],
            "timeLimitMinutes": assessment["timeLimitMinutes"],
            "passPercent": assessment["passPercent"],
            "questionCount": len(assessment["questions"]),
            "latestAttempt": None,
        }
        if assessment["id"] in latest:
            item["latestAttempt"] = _attempt_summary(latest[assessment["id"]])
        items.append(item)
    return {"assessments": items}


@router.post("/assessments/{assessment_id}/start")
async def start_assessment(
    assessment_id: str,
    user: User = Depends(current_user),
    db: AsyncSession = Depends(get_db),
) -> dict:
    assessment = get_assessment(assessment_id)
    if assessment is None:
        raise HTTPException(status_code=404, detail="That assessment is not available")
    attempt = await db.scalar(
        select(AssessmentAttempt).where(
            AssessmentAttempt.user_id == user.id,
            AssessmentAttempt.assessment_id == assessment_id,
            AssessmentAttempt.submitted_at.is_(None),
        )
    )
    if attempt is None:
        attempt = AssessmentAttempt(
            user_id=user.id,
            assessment_id=assessment_id,
            role=assessment["role"],
            started_at=datetime.now(timezone.utc),
        )
        db.add(attempt)
        await db.commit()
        await db.refresh(attempt)
    return {
        "attemptId": attempt.id,
        "assessmentId": assessment["id"],
        "role": assessment["role"],
        "title": assessment["title"],
        "timeLimitMinutes": assessment["timeLimitMinutes"],
        "passPercent": assessment["passPercent"],
        "startedAt": _as_utc(attempt.started_at).isoformat(),
        "deadline": _deadline(attempt, assessment).isoformat(),
        "questions": public_questions(assessment),
    }


@router.post("/assessments/{assessment_id}/submit")
async def submit_assessment(
    assessment_id: str,
    body: SubmitIn,
    user: User = Depends(current_user),
    db: AsyncSession = Depends(get_db),
) -> dict:
    assessment = get_assessment(assessment_id)
    if assessment is None:
        raise HTTPException(status_code=404, detail="That assessment is not available")
    attempt = await db.scalar(
        select(AssessmentAttempt).where(
            AssessmentAttempt.id == body.attempt_id,
            AssessmentAttempt.user_id == user.id,
            AssessmentAttempt.assessment_id == assessment_id,
        )
    )
    if attempt is None:
        raise HTTPException(status_code=404, detail="That attempt is not available")
    if attempt.submitted_at is not None:
        raise HTTPException(status_code=409, detail="That attempt was already submitted")
    now = datetime.now(timezone.utc)
    late = now > _deadline(attempt, assessment)
    scored = score_answers(assessment, body.answers)
    attempt.answers = body.answers
    attempt.submitted_at = now
    attempt.score_percent = scored["scorePercent"]
    attempt.late = late
    attempt.passed = scored["scorePercent"] >= assessment["passPercent"] and not late
    await db.commit()
    return {
        "attemptId": attempt.id,
        "assessmentId": assessment["id"],
        "role": assessment["role"],
        "scorePercent": scored["scorePercent"],
        "passPercent": assessment["passPercent"],
        "passed": attempt.passed,
        "late": late,
        "submittedAt": now.isoformat(),
        "results": scored["results"],
    }


@router.get("/admin/assessments")
async def admin_assessments(
    admin: User = Depends(current_admin),
    db: AsyncSession = Depends(get_db),
) -> dict:
    query = (
        select(AssessmentAttempt, User)
        .join(User, User.id == AssessmentAttempt.user_id)
        .where(AssessmentAttempt.submitted_at.is_not(None))
        .order_by(AssessmentAttempt.submitted_at.desc())
    )
    if admin.org_id is not None:
        query = query.where(User.org_id == admin.org_id)
    rows = []
    for attempt, learner in (await db.execute(query)).all():
        assessment = get_assessment(attempt.assessment_id)
        rows.append(
            {
                "id": attempt.id,
                "learnerEmail": learner.email,
                "learnerName": learner.display_name,
                "assessmentId": attempt.assessment_id,
                "role": attempt.role,
                "title": assessment["title"] if assessment else attempt.assessment_id,
                "scorePercent": attempt.score_percent,
                "passed": attempt.passed,
                "late": attempt.late,
                "submittedAt": None
                if attempt.submitted_at is None
                else _as_utc(attempt.submitted_at).isoformat(),
            }
        )
    return {"attempts": rows}
