from fastapi import APIRouter, Depends
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.db import get_db
from app.models import Capstone, QuizResult, User
from app.security import current_user
from app.skills_radar import radar_scores

router = APIRouter(prefix="/v1")


@router.get("/me/profile")
async def my_profile(user: User = Depends(current_user), db: AsyncSession = Depends(get_db)) -> dict:
    quizzes = list(await db.scalars(select(QuizResult).where(QuizResult.user_id == user.id)))
    capstones = list(await db.scalars(select(Capstone).where(Capstone.user_id == user.id)))
    return {
        "learner": user.display_name,
        "email": user.email,
        "skills": radar_scores(
            quizzes=[{"topic": item.topic, "score": item.score} for item in quizzes],
            capstones=[{"track": item.track, "score": item.score, "passed": item.passed} for item in capstones],
        ),
    }
