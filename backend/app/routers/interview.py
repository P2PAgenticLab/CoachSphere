from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field

from app.interview import ROLES, interview_prompts, score_interview

router = APIRouter(prefix="/v1")


class InterviewIn(BaseModel):
    answers: dict[str, str] = Field(default_factory=dict)


@router.get("/interview/{role}")
async def get_interview(role: str) -> dict:
    if role not in ROLES:
        raise HTTPException(status_code=404, detail="That interview role is not available")
    return {"role": role, "mode": "demo", "questions": interview_prompts(role)}


@router.post("/interview/{role}")
async def post_interview(role: str, body: InterviewIn) -> dict:
    if role not in ROLES:
        raise HTTPException(status_code=404, detail="That interview role is not available")
    return score_interview(role, body.answers)
