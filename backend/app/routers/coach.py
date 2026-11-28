from datetime import date

from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel, Field
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.config import get_settings
from app.db import get_db
from app.guard import injection_reason
from app.llm import coaching_mode, get_llm, record_usage, tokens_used_today
from app.models import LlmUsage, User
from app.security import current_user

router = APIRouter(prefix="/v1")


class PlanIn(BaseModel):
    goal: str = Field(min_length=1, max_length=500)
    weeks: int = 4


class QuizIn(BaseModel):
    topic: str = Field(min_length=1, max_length=200)


def _check_weeks(weeks: int) -> None:
    if weeks not in {2, 4}:
        raise HTTPException(status_code=422, detail="A coach plan is 2 or 4 weeks")


def validate_plan(data: dict, weeks: int) -> dict:
    title = data.get("title")
    rows = data.get("weeks")
    if not isinstance(title, str) or not title.strip():
        raise ValueError("Plan title is missing")
    if not isinstance(rows, list) or len(rows) != weeks:
        raise ValueError("Plan week count does not match the request")
    cleaned = []
    for row in rows:
        goal = row.get("goal") if isinstance(row, dict) else None
        lessons = row.get("lessons") if isinstance(row, dict) else None
        practice = row.get("practice") if isinstance(row, dict) else None
        if not isinstance(goal, str) or not goal.strip():
            raise ValueError("Each week needs a goal")
        if not isinstance(lessons, list) or not lessons or not all(isinstance(item, str) and item for item in lessons):
            raise ValueError("Each week needs lesson ids")
        if not isinstance(practice, str) or not practice.strip():
            raise ValueError("Each week needs a practice task")
        cleaned.append({"goal": goal.strip(), "lessons": lessons, "practice": practice.strip()})
    return {"title": title.strip(), "weeks": cleaned}


def validate_quiz(data: dict) -> dict:
    topic = data.get("topic")
    questions = data.get("questions")
    if not isinstance(topic, str) or not topic.strip():
        raise ValueError("Quiz topic is missing")
    if not isinstance(questions, list) or not 1 <= len(questions) <= 10:
        raise ValueError("Quiz needs between 1 and 10 questions")
    cleaned = []
    for question in questions:
        if not isinstance(question, dict):
            raise ValueError("A quiz question must be an object")
        prompt = question.get("prompt")
        choices = question.get("choices")
        index = question.get("correctIndex")
        explanation = question.get("explanation")
        if not isinstance(prompt, str) or not prompt.strip():
            raise ValueError("Each question needs a prompt")
        if not isinstance(choices, list) or not 2 <= len(choices) <= 6 or not all(isinstance(item, str) and item for item in choices):
            raise ValueError("Each question needs 2 to 6 choices")
        if not isinstance(index, int) or not 0 <= index < len(choices):
            raise ValueError("correctIndex is outside the choices")
        if not isinstance(explanation, str) or not explanation.strip():
            raise ValueError("Each question needs an explanation")
        cleaned.append(
            {
                "prompt": prompt.strip(),
                "choices": choices,
                "correctIndex": index,
                "explanation": explanation.strip(),
            }
        )
    return {"topic": topic.strip(), "questions": cleaned}


async def _require_cap(db: AsyncSession, user: User) -> None:
    settings = get_settings()
    used = await tokens_used_today(db, user.id)
    if used >= settings.token_limit_per_day:
        raise HTTPException(status_code=429, detail="Daily coaching token cap reached.")


@router.post("/coach/plan")
async def coach_plan(body: PlanIn, user: User = Depends(current_user), db: AsyncSession = Depends(get_db)) -> dict:
    _check_weeks(body.weeks)
    reason = injection_reason(body.goal)
    if reason:
        raise HTTPException(status_code=400, detail=reason)
    mode = coaching_mode()
    if mode == "live":
        await _require_cap(db, user)
    try:
        result = await get_llm().complete_json(kind="plan", user_text=body.goal, weeks=body.weeks)
        plan = validate_plan(result.parsed, body.weeks)
    except (ValueError, KeyError, TypeError) as error:
        raise HTTPException(status_code=502, detail="The coach returned a plan that did not match the schema") from error
    if mode == "live":
        await record_usage(db, user, "plan", result)
    return {"mode": mode, "provider": result.provider, "model": result.model, "plan": plan}


@router.post("/coach/quiz")
async def coach_quiz(body: QuizIn, user: User = Depends(current_user), db: AsyncSession = Depends(get_db)) -> dict:
    reason = injection_reason(body.topic)
    if reason:
        raise HTTPException(status_code=400, detail=reason)
    mode = coaching_mode()
    if mode == "live":
        await _require_cap(db, user)
    try:
        result = await get_llm().complete_json(kind="quiz", user_text=body.topic)
        quiz = validate_quiz(result.parsed)
    except (ValueError, KeyError, TypeError) as error:
        raise HTTPException(status_code=502, detail="The coach returned a quiz that did not match the schema") from error
    if mode == "live":
        await record_usage(db, user, "quiz", result)
    return {"mode": mode, "provider": result.provider, "model": result.model, "quiz": quiz}


@router.get("/coach/usage")
async def coach_usage(user: User = Depends(current_user), db: AsyncSession = Depends(get_db)) -> dict:
    today_rows = list(await db.scalars(select(LlmUsage).where(LlmUsage.user_id == user.id, LlmUsage.used_on == date.today())))
    tokens = sum(row.input_tokens + row.output_tokens for row in today_rows)
    cost = sum(row.cost_usd for row in today_rows)
    return {
        "tokens": tokens,
        "costUsd": round(cost, 6),
        "calls": len(today_rows),
        "limit": get_settings().token_limit_per_day,
    }
