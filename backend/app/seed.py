import os
from datetime import date

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models import Certificate, LearningPlan, QuizResult, User
from app.security import hash_password

DEMO_EMAIL = "koteswar@p2psofttek.com"
DEMO_PASSWORD = "super-secret"
DEMO_NAME = "Koteswar"


def demo_seed_allowed() -> bool:
    return os.environ.get("ENV", "development").lower() != "production"


async def seed_demo(session: AsyncSession) -> str:
    if not demo_seed_allowed():
        raise RuntimeError("SEED_DEMO is refused when ENV=production")
    existing = await session.scalar(select(User).where(User.email == DEMO_EMAIL))
    if existing is not None:
        await session.commit()
        return existing.id
    user = User(
        email=DEMO_EMAIL,
        password_hash=hash_password(DEMO_PASSWORD),
        display_name=DEMO_NAME,
        is_admin=False,
    )
    session.add(user)
    await session.flush()
    session.add(
        LearningPlan(
            user_id=user.id,
            title="4-week Pega BSA",
            body={
                "title": "4-week Pega BSA",
                "days": [
                    {"id": "d1", "title": "Case design", "topic": "case design", "date": "2026-11-28", "kind": "learn", "completed": True},
                    {"id": "fri", "title": "Week 1 checkpoint", "topic": "dco", "date": "2026-11-28", "kind": "checkpoint", "completed": False},
                    {"id": "final", "title": "Final assessment", "topic": "cpba", "date": "2026-12-26", "kind": "final", "completed": False},
                ],
            },
            active=True,
        )
    )
    session.add(
        QuizResult(
            user_id=user.id,
            day_label="Final",
            topic="final",
            correct=8,
            total=10,
            score=0.8,
            taken_on=date(2026, 11, 28),
        )
    )
    await session.flush()
    session.add(
        Certificate(
            user_id=user.id,
            title="P2P Agentic AI — 4-week Pega BSA Certificate",
            score=0.8,
            issued_on=date(2026, 11, 28),
        )
    )
    await session.commit()
    return user.id
