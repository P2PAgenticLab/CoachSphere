from fastapi import APIRouter, Depends
from fastapi.responses import Response
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.db import get_db
from app.models import Certificate, Intake, LearningPlan, QuizResult, User
from app.security import current_admin

router = APIRouter(prefix="/v1")

STAGES = (
    ("signup", "Sign up"),
    ("intake", "Intake"),
    ("plan", "Plan"),
    ("first_quiz", "First quiz"),
    ("checkpoint", "Checkpoint"),
    ("certificate", "Certificate"),
)


def _checkpoint_done(body: dict | None) -> bool:
    for day in (body or {}).get("days") or []:
        if day.get("kind") == "checkpoint" and day.get("completed"):
            return True
    return False


async def _funnel(db: AsyncSession, org_id: str | None) -> list[dict]:
    users = list(await db.scalars(select(User).where(User.org_id == org_id) if org_id else select(User)))
    ids = {user.id for user in users}
    intakes = set(await db.scalars(select(Intake.user_id)))
    plans = list(await db.scalars(select(LearningPlan)))
    quizzes = set(await db.scalars(select(QuizResult.user_id)))
    certificates = set(await db.scalars(select(Certificate.user_id)))
    planned = {plan.user_id for plan in plans if plan.user_id in ids}
    checked = {plan.user_id for plan in plans if plan.user_id in ids and _checkpoint_done(plan.body)}
    counts = {
        "signup": len(ids),
        "intake": len(ids & intakes),
        "plan": len(planned),
        "first_quiz": len(ids & quizzes),
        "checkpoint": len(checked),
        "certificate": len(ids & certificates),
    }
    return [{"id": stage_id, "label": label, "count": counts[stage_id]} for stage_id, label in STAGES]


def _csv(stages: list[dict]) -> str:
    lines = ["stage,count"]
    lines.extend(f"{item['id']},{item['count']}" for item in stages)
    return "\n".join(lines) + "\n"


@router.get("/admin/funnel")
async def admin_funnel(admin: User = Depends(current_admin), db: AsyncSession = Depends(get_db)) -> dict:
    return {"stages": await _funnel(db, admin.org_id)}


@router.get("/admin/funnel.csv")
async def admin_funnel_csv(admin: User = Depends(current_admin), db: AsyncSession = Depends(get_db)) -> Response:
    body = _csv(await _funnel(db, admin.org_id))
    return Response(
        content=body,
        media_type="text/csv",
        headers={"Content-Disposition": "attachment; filename=funnel.csv"},
    )
