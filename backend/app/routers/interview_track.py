from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field

from app.interview_track import ROLES, interview_plan, score_rubric

router = APIRouter(prefix="/v1")


class RubricIn(BaseModel):
    answer: str = Field(default="")


@router.get("/interview-track/{role}")
async def get_interview_track(role: str) -> dict:
    if role not in ROLES:
        raise HTTPException(status_code=404, detail="That interview track is not available")
    return interview_plan(role)


@router.post("/interview-track/{role}")
async def post_interview_track(role: str, body: RubricIn) -> dict:
    if role not in ROLES:
        raise HTTPException(status_code=404, detail="That interview track is not available")
    return score_rubric(role, body.answer)
