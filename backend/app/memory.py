from datetime import datetime, timezone

from sqlalchemy.ext.asyncio import AsyncSession

from app.models import CoachMemory


def render_progress_summary(display_name: str, dashboard: dict) -> str:
    name = display_name.strip() or "Learner"
    percent = int(round(float(dashboard.get("percentComplete") or 0) * 100))
    streak = int(dashboard.get("streak") or 0)
    weak = dashboard.get("weakTopics") or []
    topics = ", ".join(str(item) for item in weak) if weak else "none"
    plan = dashboard.get("planTitle") or "no active plan"
    return f"{name} is {percent} percent through {plan}. Streak {streak}. Weak topics: {topics}."


async def memory_text(db: AsyncSession, user_id: str) -> str:
    row = await db.get(CoachMemory, user_id)
    if row is None:
        return ""
    return row.summary.strip()


async def save_memory(db: AsyncSession, user_id: str, summary: str) -> CoachMemory:
    row = await db.get(CoachMemory, user_id)
    if row is None:
        row = CoachMemory(user_id=user_id, summary=summary, updated_at=datetime.now(timezone.utc))
        db.add(row)
    else:
        row.summary = summary
        row.updated_at = datetime.now(timezone.utc)
    return row
