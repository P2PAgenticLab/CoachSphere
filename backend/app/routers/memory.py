from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession

from app.db import get_db
from app.memory import memory_text, render_progress_summary, save_memory
from app.models import CoachMemory, User
from app.routers.accounts import _dashboard_for
from app.security import current_user

router = APIRouter(prefix="/v1")


@router.get("/me/memory")
async def read_memory(user: User = Depends(current_user), db: AsyncSession = Depends(get_db)) -> dict:
    return {"summary": await memory_text(db, user.id)}


@router.post("/me/memory")
async def refresh_memory(user: User = Depends(current_user), db: AsyncSession = Depends(get_db)) -> dict:
    dashboard = await _dashboard_for(user, db)
    summary = render_progress_summary(user.display_name, dashboard)
    await save_memory(db, user.id, summary)
    await db.commit()
    return {"summary": summary}


@router.delete("/me/memory")
async def reset_memory(user: User = Depends(current_user), db: AsyncSession = Depends(get_db)) -> dict:
    row = await db.get(CoachMemory, user.id)
    if row is not None:
        await db.delete(row)
        await db.commit()
    return {"summary": ""}
