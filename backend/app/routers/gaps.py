from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field

from app.gaps import analyze_gap_live, list_roles

router = APIRouter(prefix="/v1")


class GapIn(BaseModel):
    role_id: str = Field(min_length=1, max_length=80)
    resume_text: str = ""
    job_text: str = ""
    pdf_base64: str = ""


@router.get("/gaps/roles")
async def gap_roles() -> dict:
    return {"roles": list_roles()}


@router.post("/gaps")
async def gap_analysis(body: GapIn) -> dict:
    if not (body.resume_text.strip() or body.job_text.strip() or body.pdf_base64.strip()):
        raise HTTPException(status_code=422, detail="Paste a resume, a job description, or upload a PDF")
    try:
        return await analyze_gap_live(
            role_id=body.role_id.strip(),
            resume_text=body.resume_text,
            job_text=body.job_text,
            pdf_base64=body.pdf_base64,
        )
    except KeyError:
        raise HTTPException(status_code=404, detail="That role is not in the catalog") from None
