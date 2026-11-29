from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel, Field
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.capstones import CAPSTONES, list_capstones, review_capstone
from app.db import get_db
from app.llm import coaching_mode, get_llm
from app.models import Capstone, User
from app.security import current_user

router = APIRouter(prefix="/v1")


class CapstoneIn(BaseModel):
    track: str
    text: str = ""
    url: str = ""


@router.get("/capstones")
async def capstone_briefs() -> dict:
    return {"capstones": list_capstones()}


@router.post("/me/capstones", status_code=201)
async def submit_capstone(
    body: CapstoneIn,
    user: User = Depends(current_user),
    db: AsyncSession = Depends(get_db),
) -> dict:
    if body.track not in CAPSTONES:
        raise HTTPException(status_code=422, detail="Choose a Python, Pega BSA, Pega CSA, Agentic AI, Cloud/DevOps, or dbt capstone")
    submission = " ".join(part.strip() for part in (body.text, body.url) if part.strip())
    if len(submission) < 20:
        raise HTTPException(status_code=422, detail="Add a write-up or a link")
    extra: set[str] = set()
    mode = "demo"
    if coaching_mode() == "live":
        try:
            completed = await get_llm().complete_json(kind="capstone", user_text=submission, weeks=4)
            named = completed.parsed.get("criteria") or []
            extra = {str(item) for item in named}
            mode = "live"
        except Exception:
            mode = "demo"
    reviewed = review_capstone(body.track, submission, extra)
    reviewed["mode"] = mode
    record = Capstone(
        user_id=user.id,
        track=body.track,
        submission=submission[:4000],
        score=reviewed["score"],
        passed=reviewed["passed"],
        review=reviewed["review"],
    )
    db.add(record)
    await db.commit()
    await db.refresh(record)
    reviewed["id"] = record.id
    return reviewed
