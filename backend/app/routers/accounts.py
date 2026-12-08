import secrets
from datetime import date, datetime, timedelta, timezone

import httpx
import jwt
from fastapi import APIRouter, Depends, HTTPException, Query, Request, Response
from pydantic import BaseModel, Field
from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.certificate_pdf import render_certificate_pdf
from app.ics import render_ics
from app.config import get_settings
from app.dashboard import build_dashboard
from app.db import get_db
from app.export import learners_to_csv
from app.linkedin import authorize_url, build_state, fetch_basic_profile, linkedin_configured, read_state
from app.audit import record_audit
from app.auth_links import issue_link
from app.notify import notify
from app.month2 import MONTH2_CERTIFICATES, month2_plan
from app.models import (
    AuthToken,
    Capstone,
    MentorGrade,
    Certificate,
    Intake,
    LabResult,
    LearningPlan,
    LlmUsage,
    MentorAssignment,
    MentorComment,
    Organization,
    QuizResult,
    ReviewCard,
    StudySession,
    User,
)
from app.reminders import deliver_reminder
from app.rate_limit import allow, too_many
from app.review_schedule import next_interval_days
from app.seed import DEMO_PASSWORD
from app.security import create_token, current_admin, current_user, hash_password, verify_password

router = APIRouter(prefix="/v1")


class SignupIn(BaseModel):
    email: str
    password: str = Field(min_length=8)
    display_name: str = Field(min_length=1, max_length=80)
    invite: str | None = None


class LoginIn(BaseModel):
    email: str
    password: str


class IntakeIn(BaseModel):
    answers: dict


class PlanDayIn(BaseModel):
    id: str
    title: str
    topic: str
    date: str
    kind: str = "learn"
    completed: bool = False


class PlanIn(BaseModel):
    title: str
    days: list[PlanDayIn]


class MissedQuestion(BaseModel):
    question_id: str = Field(min_length=1, max_length=80)
    lesson_id: str = Field(min_length=1, max_length=80)
    prompt: str = Field(min_length=1, max_length=500)
    answer: str = Field(default="", max_length=500)
    explanation: str = Field(default="", max_length=500)


class QuizIn(BaseModel):
    topic: str
    correct: int = Field(ge=0)
    total: int = Field(default=10, ge=1)
    day_label: str
    taken_on: date | None = None
    missed: list[MissedQuestion] = Field(default_factory=list)


class LabIn(BaseModel):
    subject_id: str = Field(min_length=1, max_length=80)
    lesson_id: str = Field(min_length=1, max_length=80)
    lab_id: str = Field(min_length=1, max_length=80)
    passed: int = Field(ge=0, le=20)
    total: int = Field(ge=1, le=20)


class LeaderboardIn(BaseModel):
    opt_in: bool


class StudyIn(BaseModel):
    topic: str
    minutes: int = Field(gt=0, le=600)
    studied_on: date | None = None


def _public_user(user: User) -> dict:
    return {
        "id": user.id,
        "email": user.email,
        "displayName": user.display_name,
        "isAdmin": user.is_admin,
    }


def _normalize_email(email: str) -> str:
    cleaned = email.strip().lower()
    if "@" not in cleaned or "." not in cleaned.split("@")[-1]:
        raise HTTPException(status_code=422, detail="Enter a valid email")
    return cleaned


@router.post("/auth/signup", status_code=201)
async def signup(body: SignupIn, request: Request, response: Response, db: AsyncSession = Depends(get_db)) -> dict:
    settings = get_settings()
    client_host = request.client.host if request.client else "unknown"
    if not allow(f"signup:{client_host}", settings.signup_rate_limit):
        raise too_many("Too many signup attempts. Wait a minute and try again.")
    email = _normalize_email(body.email)
    existing = await db.scalar(select(User).where(User.email == email))
    if existing is not None:
        raise HTTPException(status_code=409, detail="An account with that email already exists")
    from app.routers.orgs import membership_for_signup

    org_id, cohort_id, invite_admin = await membership_for_signup(db, body.invite)
    from app.bootstrap import bootstrap_makes_admin

    user = User(
        email=email,
        password_hash=hash_password(body.password),
        display_name=body.display_name.strip(),
        is_admin=email in settings.admin_email_set or invite_admin or await bootstrap_makes_admin(db, email),
        org_id=org_id,
        cohort_id=cohort_id,
        email_verified=False,
    )
    db.add(user)
    await db.commit()
    await db.refresh(user)
    token = create_token(user)
    _set_cookie(response, token)
    dev_link = await issue_link(db, user, "verify")
    payload = {"token": token, "user": _public_user(user)}
    if dev_link:
        payload["devVerificationUrl"] = dev_link
    return payload


@router.post("/auth/login")
async def login(body: LoginIn, request: Request, response: Response, db: AsyncSession = Depends(get_db)) -> dict:
    settings = get_settings()
    client_host = request.client.host if request.client else "unknown"
    if not allow(f"login:{client_host}", settings.login_rate_limit):
        raise too_many("Too many login attempts. Wait a minute and try again.")
    if settings.env.lower() == "production" and body.password == DEMO_PASSWORD:
        raise HTTPException(status_code=401, detail="Email or password is wrong")
    email = _normalize_email(body.email)
    user = await db.scalar(select(User).where(User.email == email))
    if user is None or not verify_password(user.password_hash, body.password):
        raise HTTPException(status_code=401, detail="Email or password is wrong")
    if settings.env.lower() == "production" and not user.email_verified:
        raise HTTPException(status_code=403, detail="Verify your email before you sign in")
    token = create_token(user)
    _set_cookie(response, token)
    return {"token": token, "user": _public_user(user)}


@router.get("/auth/linkedin")
async def linkedin_start() -> dict:
    settings = get_settings()
    if not linkedin_configured(settings):
        return {
            "configured": False,
            "message": "LinkedIn sign-in is not configured. Paste your profile on the intake page.",
        }
    state = build_state(settings)
    return {"configured": True, "authorizeUrl": authorize_url(settings, state)}


class LinkedInCallbackIn(BaseModel):
    code: str
    state: str


@router.post("/auth/linkedin/callback")
async def linkedin_callback(
    body: LinkedInCallbackIn,
    response: Response,
    db: AsyncSession = Depends(get_db),
) -> dict:
    settings = get_settings()
    if not linkedin_configured(settings):
        raise HTTPException(status_code=404, detail="LinkedIn sign-in is not configured")
    try:
        read_state(settings, body.state)
    except jwt.PyJWTError as error:
        raise HTTPException(status_code=400, detail="LinkedIn sign-in expired. Start again.") from error
    async with httpx.AsyncClient(timeout=15) as client:
        profile = await fetch_basic_profile(settings, body.code, client)
    if not profile["email"]:
        raise HTTPException(status_code=400, detail="LinkedIn did not return an email")
    email = profile["email"].strip().lower()
    user = await db.scalar(select(User).where(User.email == email))
    if user is None:
        user = User(
            email=email,
            password_hash=hash_password(secrets.token_urlsafe(24)),
            display_name=profile["name"][:80],
            is_admin=email in settings.admin_email_set,
        )
        db.add(user)
        await db.commit()
        await db.refresh(user)
    token = create_token(user)
    _set_cookie(response, token)
    return {
        "token": token,
        "user": _public_user(user),
        "picture": profile["picture"],
    }


@router.post("/me/reminder")
async def daily_reminder(user: User = Depends(current_user), db: AsyncSession = Depends(get_db)) -> dict:
    plan = await db.scalar(select(LearningPlan).where(LearningPlan.user_id == user.id, LearningPlan.active.is_(True)))
    return deliver_reminder(
        get_settings(),
        to=user.email,
        display_name=user.display_name,
        plan_title=plan.title if plan else None,
    )


@router.post("/auth/logout")
async def logout(response: Response) -> dict:
    response.delete_cookie("coachsphere_session")
    return {"ok": True}


@router.get("/me")
async def me(user: User = Depends(current_user)) -> dict:
    return _public_user(user)


@router.put("/me/leaderboard")
async def set_leaderboard(
    body: LeaderboardIn,
    user: User = Depends(current_user),
    db: AsyncSession = Depends(get_db),
) -> dict:
    user.leaderboard_opt_in = body.opt_in
    await db.commit()
    return {"optIn": user.leaderboard_opt_in}


@router.get("/me/leaderboard")
async def cohort_leaderboard(user: User = Depends(current_user), db: AsyncSession = Depends(get_db)) -> dict:
    if not user.org_id or not user.cohort_id:
        raise HTTPException(status_code=404, detail="Join a cohort before opening the leaderboard")
    people = list(
        await db.scalars(
            select(User).where(
                User.org_id == user.org_id,
                User.cohort_id == user.cohort_id,
                User.leaderboard_opt_in.is_(True),
            )
        )
    )
    entries = []
    for person in people:
        board = await _dashboard_for(person, db)
        entries.append(
            {
                "displayName": person.display_name,
                "streak": board["streak"],
                "percentComplete": board["percentComplete"],
            }
        )
    entries.sort(key=lambda item: (-item["streak"], -item["percentComplete"], item["displayName"]))
    return {"cohortId": user.cohort_id, "entries": entries}


@router.get("/me/export")
async def export_account(user: User = Depends(current_user), db: AsyncSession = Depends(get_db)) -> dict:
    return await _export_payload(user, db)


@router.delete("/me", status_code=204)
async def delete_account(
    response: Response,
    user: User = Depends(current_user),
    db: AsyncSession = Depends(get_db),
) -> Response:
    await _delete_account(db, user)
    response.delete_cookie("coachsphere_session", path="/")
    return Response(status_code=204)


@router.put("/me/intake")
async def save_intake(body: IntakeIn, user: User = Depends(current_user), db: AsyncSession = Depends(get_db)) -> dict:
    record = await db.get(Intake, user.id)
    if record is None:
        record = Intake(user_id=user.id, answers=body.answers)
        db.add(record)
    else:
        record.answers = body.answers
        record.updated_at = datetime.now(timezone.utc)
    await db.commit()
    return {"ok": True}


@router.post("/me/plan", status_code=201)
async def save_plan(body: PlanIn, user: User = Depends(current_user), db: AsyncSession = Depends(get_db)) -> dict:
    existing = await db.scalars(select(LearningPlan).where(LearningPlan.user_id == user.id, LearningPlan.active.is_(True)))
    for plan in existing:
        plan.active = False
    plan = LearningPlan(
        user_id=user.id,
        title=body.title,
        body={"title": body.title, "days": [day.model_dump() for day in body.days]},
        active=True,
    )
    db.add(plan)
    await db.commit()
    return {"id": plan.id, "title": plan.title}


class Month2In(BaseModel):
    role: str = Field(pattern="^(pega-bsa|python-developer|pega-csa|backend-api-engineer|ai-engineer|pega-cssa|pega-lsa|cloud-devops-engineer|data-engineer)$")


@router.post("/me/plan/month2", status_code=201)
async def save_month2_plan(body: Month2In, user: User = Depends(current_user), db: AsyncSession = Depends(get_db)) -> dict:
    required = MONTH2_CERTIFICATES[body.role]
    titles = set(await db.scalars(select(Certificate.title).where(Certificate.user_id == user.id)))
    if required not in titles:
        raise HTTPException(status_code=403, detail="Month 2 opens after the month 1 certificate")
    built = month2_plan(get_settings().content_path(), body.role)
    existing = await db.scalars(select(LearningPlan).where(LearningPlan.user_id == user.id, LearningPlan.active.is_(True)))
    for plan in existing:
        plan.active = False
    plan = LearningPlan(
        user_id=user.id,
        title=built["title"],
        body={"title": built["title"], "days": built["days"], "month": 2, "role": body.role},
        active=True,
    )
    db.add(plan)
    await db.commit()
    return {"id": plan.id, "title": plan.title, "distinct": built["distinct"], "days": built["days"]}


@router.get("/me/plan.ics")
async def plan_calendar(user: User = Depends(current_user), db: AsyncSession = Depends(get_db)) -> Response:
    plan = await db.scalar(
        select(LearningPlan).where(LearningPlan.user_id == user.id, LearningPlan.active.is_(True))
    )
    title = "CoachSphere" if plan is None else plan.title
    days = [] if plan is None else list((plan.body or {}).get("days") or [])
    body = render_ics(title, days)
    return Response(
        content=body,
        media_type="text/calendar",
        headers={"Content-Disposition": "attachment; filename=coachsphere.ics"},
    )


async def _save_review_card(
    db: AsyncSession,
    user_id: str,
    *,
    question_id: str,
    lesson_id: str,
    prompt: str,
    answer: str,
    explanation: str = "",
) -> bool:
    """Insert a due card. Fill a blank answer or explanation on a card that already exists."""
    text = answer.strip()[:500]
    why = explanation.strip()[:500]
    existing = await db.scalar(select(ReviewCard).where(ReviewCard.user_id == user_id, ReviewCard.question_id == question_id))
    if existing is None:
        db.add(
            ReviewCard(
                user_id=user_id,
                question_id=question_id,
                lesson_id=lesson_id,
                prompt=prompt,
                answer=text,
                explanation=why,
                interval_days=1,
                due_on=date.today(),
            )
        )
        return True
    if not existing.answer and text:
        existing.answer = text
    if not existing.explanation and why:
        existing.explanation = why
    return False


@router.post("/me/quizzes", status_code=201)
async def save_quiz(
    body: QuizIn,
    user: User = Depends(current_user),
    db: AsyncSession = Depends(get_db),
) -> dict:
    settings = get_settings()
    if not allow(f"quiz:{user.id}", settings.quiz_rate_limit):
        raise too_many("Too many quiz submissions. Wait a minute and try again.")
    if body.correct > body.total:
        raise HTTPException(status_code=422, detail="Correct answers cannot exceed the total")
    result = QuizResult(
        user_id=user.id,
        day_label=body.day_label,
        topic=body.topic,
        correct=body.correct,
        total=body.total,
        score=body.correct / body.total,
        taken_on=body.taken_on or date.today(),
    )
    db.add(result)
    for missed in body.missed:
        await _save_review_card(
            db,
            user.id,
            question_id=missed.question_id,
            lesson_id=missed.lesson_id,
            prompt=missed.prompt,
            answer=missed.answer,
            explanation=missed.explanation,
        )
    await db.commit()
    return {"id": result.id, "score": result.score}


@router.post("/me/reviews", status_code=201)
async def add_reviews(body: dict, user: User = Depends(current_user), db: AsyncSession = Depends(get_db)) -> dict:
    created = 0
    for raw in body.get("missed") or []:
        if not isinstance(raw, dict):
            continue
        question_id = str(raw.get("question_id") or "")[:80]
        lesson_id = str(raw.get("lesson_id") or "")[:80]
        prompt = str(raw.get("prompt") or "")[:500]
        if not question_id or not lesson_id or not prompt:
            continue
        if await _save_review_card(
            db,
            user.id,
            question_id=question_id,
            lesson_id=lesson_id,
            prompt=prompt,
            answer=str(raw.get("answer") or ""),
            explanation=str(raw.get("explanation") or ""),
        ):
            created += 1
    await db.commit()
    return {"added": created}


@router.get("/me/reviews")
async def due_reviews(user: User = Depends(current_user), db: AsyncSession = Depends(get_db)) -> dict:
    rows = list(
        await db.scalars(
            select(ReviewCard).where(ReviewCard.user_id == user.id, ReviewCard.due_on <= date.today())
        )
    )
    return {
        "cards": [
            {
                "id": row.id,
                "questionId": row.question_id,
                "lessonId": row.lesson_id,
                "prompt": row.prompt,
                "answer": row.answer,
                "explanation": row.explanation,
                "dueOn": row.due_on.isoformat(),
            }
            for row in rows
        ]
    }


@router.post("/me/reviews/{card_id}")
async def grade_review(
    card_id: str,
    body: dict,
    user: User = Depends(current_user),
    db: AsyncSession = Depends(get_db),
) -> dict:
    card = await db.get(ReviewCard, card_id)
    if card is None or card.user_id != user.id:
        raise HTTPException(status_code=404, detail="That card is not in your deck")
    grade = str(body.get("grade") or "")
    if grade not in {"again", "good"}:
        raise HTTPException(status_code=422, detail="Grade the card again or good")
    card.interval_days = next_interval_days(card.interval_days, remembered=grade == "good")
    card.due_on = date.today() + timedelta(days=card.interval_days)
    await db.commit()
    return {"id": card.id, "dueOn": card.due_on.isoformat(), "intervalDays": card.interval_days}


@router.post("/me/labs", status_code=201)
async def save_lab(body: LabIn, user: User = Depends(current_user), db: AsyncSession = Depends(get_db)) -> dict:
    if body.passed > body.total:
        raise HTTPException(status_code=422, detail="Passed tests cannot exceed the total")
    result = LabResult(
        user_id=user.id,
        subject_id=body.subject_id,
        lesson_id=body.lesson_id,
        lab_id=body.lab_id,
        passed=body.passed,
        total=body.total,
        score=body.passed / body.total,
        taken_on=date.today(),
        created_at=datetime.now(timezone.utc),
    )
    db.add(result)
    await db.commit()
    return {"id": result.id, "score": result.score}


@router.post("/me/study", status_code=201)
async def save_study(body: StudyIn, user: User = Depends(current_user), db: AsyncSession = Depends(get_db)) -> dict:
    session = StudySession(
        user_id=user.id,
        topic=body.topic,
        minutes=body.minutes,
        studied_on=body.studied_on or date.today(),
    )
    db.add(session)
    await db.commit()
    return {"id": session.id}


CERTIFICATE_TRACKS = {
    "python": "P2P Agentic AI — Python Certificate",
    "pega-bsa": "P2P Agentic AI — Pega BSA Certificate",
    "pega-csa": "P2P Agentic AI — Pega CSA Certificate",
    "pega-cssa": "P2P Agentic AI — Pega CSSA Certificate",
    "pega-lsa": "P2P Agentic AI — Pega LSA Certificate",
    "agentic-ai": "P2P Agentic AI — Agentic AI Certificate",
    "cloud-devops": "P2P Agentic AI — Cloud and DevOps Certificate",
    "dbt": "P2P Agentic AI — dbt Certificate",
}

# Advanced titles follow the month 1 certificate of the same track.
ADVANCED_CERTIFICATES = {
    "python-advanced": ("P2P Agentic AI — Python Advanced Certificate", CERTIFICATE_TRACKS["python"]),
    "pega-bsa-advanced": ("P2P Agentic AI — Pega BSA Advanced Certificate", CERTIFICATE_TRACKS["pega-bsa"]),
    "pega-csa-advanced": ("P2P Agentic AI — Pega CSA Advanced Certificate", CERTIFICATE_TRACKS["pega-csa"]),
    "agentic-ai-advanced": ("P2P Agentic AI — Agentic AI Advanced Certificate", CERTIFICATE_TRACKS["agentic-ai"]),
    "cloud-devops-advanced": ("P2P Agentic AI — Cloud and DevOps Advanced Certificate", CERTIFICATE_TRACKS["cloud-devops"]),
    "dbt-advanced": ("P2P Agentic AI — dbt Advanced Certificate", CERTIFICATE_TRACKS["dbt"]),
}


@router.post("/me/certificates", status_code=201)
async def issue_certificate(request: Request, user: User = Depends(current_user), db: AsyncSession = Depends(get_db)) -> dict:
    quizzes = list(await db.scalars(select(QuizResult).where(QuizResult.user_id == user.id)))
    if not quizzes:
        raise HTTPException(status_code=422, detail="Pass the final assessment before a certificate is issued")
    final = max(quizzes, key=lambda item: item.created_at or datetime.min.replace(tzinfo=timezone.utc))
    if final.score < 0.8:
        raise HTTPException(status_code=422, detail="A certificate needs a final score of at least 80%")
    track = None
    if request.headers.get("content-type", "").startswith("application/json"):
        payload = await request.json()
        if isinstance(payload, dict):
            track = payload.get("track")
    advanced_base = None
    if track in ADVANCED_CERTIFICATES:
        title, required = ADVANCED_CERTIFICATES[str(track)]
        owned = set(await db.scalars(select(Certificate.title).where(Certificate.user_id == user.id)))
        if required not in owned:
            raise HTTPException(status_code=422, detail="An advanced certificate follows the month 1 certificate")
        advanced_base = str(track).removesuffix("-advanced")
    elif track:
        title = CERTIFICATE_TRACKS.get(str(track))
        if title is None:
            raise HTTPException(
                status_code=422,
                detail="Choose a Python, Pega BSA, Pega CSA, Agentic AI, Cloud/DevOps, or dbt certificate",
            )
    else:
        plan = await db.scalar(
            select(LearningPlan).where(LearningPlan.user_id == user.id, LearningPlan.active.is_(True))
        )
        title = f"P2P Agentic AI — {plan.title if plan else 'Learning'} Certificate"
    score = final.score
    capstone_counted = False
    capstone_track = advanced_base or (str(track) if track else None)
    if capstone_track:
        capstone = await db.scalar(
            select(Capstone)
            .where(Capstone.user_id == user.id, Capstone.track == capstone_track, Capstone.passed.is_(True))
            .order_by(Capstone.created_at.desc())
        )
        if capstone is not None:
            score = round((final.score + capstone.score) / 2, 4)
            capstone_counted = True
    certificate = Certificate(user_id=user.id, title=title, score=score, issued_on=date.today())
    db.add(certificate)
    await db.flush()
    await record_audit(
        db,
        org_id=user.org_id,
        actor_email=user.email,
        action="certificate",
        detail=certificate.id or title,
    )
    await notify(
        db,
        user_id=user.id,
        kind="certificate",
        dedupe_key=f"certificate:{certificate.id}",
        title="Certificate issued",
        body=title,
    )
    await db.commit()
    return {
        "id": certificate.id,
        "title": certificate.title,
        "score": certificate.score,
        "capstoneCounted": capstone_counted,
    }


@router.get("/certificates/{certificate_id}")
async def verify_certificate(certificate_id: str, db: AsyncSession = Depends(get_db)) -> dict:
    found = await _certificate_view(certificate_id, db)
    if found is None:
        raise HTTPException(status_code=404, detail="Certificate not found")
    return found


@router.get("/certificates/{certificate_id}/pdf")
async def download_certificate(certificate_id: str, db: AsyncSession = Depends(get_db)) -> Response:
    found = await _certificate_view(certificate_id, db)
    if found is None:
        raise HTTPException(status_code=404, detail="Certificate not found")
    pdf = render_certificate_pdf(
        learner=found["learner"],
        title=found["title"],
        score=found["score"],
        issued_on=found["issuedOn"],
        certificate_id=found["id"],
        brand_name=str(found.get("brandName") or ""),
    )
    return Response(content=pdf, media_type="application/pdf")


async def _certificate_view(certificate_id: str, db: AsyncSession) -> dict | None:
    certificate = await db.get(Certificate, certificate_id)
    if certificate is None:
        return None
    learner = await db.get(User, certificate.user_id)
    org = await db.get(Organization, learner.org_id) if learner and learner.org_id else None
    brand_name = ""
    logo_url = ""
    brand_color = ""
    if org is not None:
        brand_name = (org.brand_name or org.name or "").strip()
        logo_url = (org.logo_url or "").strip()
        brand_color = (org.brand_color or "").strip()
    return {
        "id": certificate.id,
        "title": certificate.title,
        "learner": learner.display_name if learner else "Learner",
        "score": certificate.score,
        "issuedOn": certificate.issued_on.isoformat(),
        "issuer": "P2P Softtek LLC",
        "brandName": brand_name,
        "logoUrl": logo_url,
        "brandColor": brand_color,
    }


@router.get("/me/dashboard")
async def my_dashboard(user: User = Depends(current_user), db: AsyncSession = Depends(get_db)) -> dict:
    return await _dashboard_for(user, db)


async def _learner_rows(db: AsyncSession, org_id: str | None = None) -> list[dict]:
    rows, _total = await _learner_page(db, org_id, limit=10_000, offset=0)
    return rows


async def _learner_page(
    db: AsyncSession,
    org_id: str | None,
    limit: int,
    offset: int,
) -> tuple[list[dict], int]:
    filters = [User.org_id == org_id] if org_id else []
    count_query = select(func.count()).select_from(User)
    list_query = select(User).order_by(User.email)
    if filters:
        count_query = count_query.where(*filters)
        list_query = list_query.where(*filters)
    total = int(await db.scalar(count_query) or 0)
    users = list(await db.scalars(list_query.limit(limit).offset(offset)))
    rows = []
    for user in users:
        dashboard = await _dashboard_for(user, db)
        rows.append(
            {
                "id": user.id,
                "email": user.email,
                "displayName": user.display_name,
                "planTitle": dashboard["planTitle"],
                "percentComplete": dashboard["percentComplete"],
                "streak": dashboard["streak"],
                "hoursSpent": dashboard["hoursSpent"],
                "certificate": None if dashboard["certificate"] is None else dashboard["certificate"]["title"],
            }
        )
    return rows, total


@router.get("/admin/learners")
async def admin_learners(
    admin: User = Depends(current_admin),
    db: AsyncSession = Depends(get_db),
    limit: int = Query(default=50, ge=1, le=100),
    offset: int = Query(default=0, ge=0),
) -> dict:
    rows, total = await _learner_page(db, admin.org_id, limit, offset)
    return {"learners": rows, "total": total, "limit": limit, "offset": offset}


@router.get("/admin/learners/{learner_id}/dashboard")
async def admin_learner_dashboard(
    learner_id: str,
    admin: User = Depends(current_admin),
    db: AsyncSession = Depends(get_db),
) -> dict:
    learner = await db.get(User, learner_id)
    if learner is None or (admin.org_id is not None and learner.org_id != admin.org_id):
        raise HTTPException(status_code=404, detail="Learner not found")
    board = await _dashboard_for(learner, db)
    board["id"] = learner.id
    board["email"] = learner.email
    board["displayName"] = learner.display_name
    return board


@router.get("/admin/learners.csv")
async def admin_learners_csv(admin: User = Depends(current_admin), db: AsyncSession = Depends(get_db)) -> Response:
    body = learners_to_csv(await _learner_rows(db, admin.org_id))
    return Response(
        content=body,
        media_type="text/csv",
        headers={"Content-Disposition": "attachment; filename=learners.csv"},
    )


async def _dashboard_for(user: User, db: AsyncSession) -> dict:
    plan_row = await db.scalar(
        select(LearningPlan).where(LearningPlan.user_id == user.id, LearningPlan.active.is_(True))
    )
    quizzes = list(await db.scalars(select(QuizResult).where(QuizResult.user_id == user.id)))
    sessions = list(await db.scalars(select(StudySession).where(StudySession.user_id == user.id)))
    certificate = await db.scalar(
        select(Certificate).where(Certificate.user_id == user.id).order_by(Certificate.created_at.desc())
    )
    labs = list(await db.scalars(select(LabResult).where(LabResult.user_id == user.id)))
    grades = list(
        await db.scalars(select(MentorGrade).where(MentorGrade.learner_id == user.id).order_by(MentorGrade.created_at.desc()))
    )
    board = build_dashboard(
        display_name=user.display_name,
        plan=None if plan_row is None else plan_row.body,
        quizzes=[
            {
                "taken_on": item.taken_on.isoformat(),
                "score": item.score,
                "topic": item.topic,
                "day_label": item.day_label,
                "created_at": item.created_at.isoformat() if item.created_at else "",
            }
            for item in quizzes
        ],
        sessions=[{"minutes": item.minutes, "topic": item.topic} for item in sessions],
        certificate=None
        if certificate is None
        else {"id": certificate.id, "title": certificate.title, "score": certificate.score, "issuedOn": certificate.issued_on.isoformat()},
        today=date.today(),
        feedback=[
            {
                "target": item.target,
                "targetId": item.target_id,
                "situation": item.situation,
                "task": item.task,
                "action": item.action,
                "result": item.result,
                "comment": item.comment,
            }
            for item in grades
        ],
    )
    board["labs"] = _latest_labs(labs)
    due = await db.scalar(
        select(func.count())
        .select_from(ReviewCard)
        .where(ReviewCard.user_id == user.id, ReviewCard.due_on <= date.today())
    )
    board["dueReviews"] = int(due or 0)
    return board


def _latest_labs(rows: list[LabResult]) -> list[dict]:
    ordered = sorted(rows, key=lambda item: item.created_at or datetime.min.replace(tzinfo=timezone.utc))
    latest: dict[tuple[str, str], LabResult] = {}
    for item in ordered:
        latest[(item.lesson_id, item.lab_id)] = item
    return [
        {
            "lessonId": item.lesson_id,
            "labId": item.lab_id,
            "passed": item.passed,
            "total": item.total,
            "score": item.score,
        }
        for item in latest.values()
    ]


async def _export_payload(user: User, db: AsyncSession) -> dict:
    intake = await db.get(Intake, user.id)
    plans = list(await db.scalars(select(LearningPlan).where(LearningPlan.user_id == user.id)))
    quizzes = list(await db.scalars(select(QuizResult).where(QuizResult.user_id == user.id)))
    sessions = list(await db.scalars(select(StudySession).where(StudySession.user_id == user.id)))
    labs = list(await db.scalars(select(LabResult).where(LabResult.user_id == user.id)))
    certificates = list(await db.scalars(select(Certificate).where(Certificate.user_id == user.id)))
    usage = list(await db.scalars(select(LlmUsage).where(LlmUsage.user_id == user.id)))
    return {
        "learner": {
            "id": user.id,
            "email": user.email,
            "displayName": user.display_name,
            "orgId": user.org_id,
            "cohortId": user.cohort_id,
        },
        "intake": None if intake is None else intake.answers,
        "plans": [{"id": item.id, "title": item.title, "body": item.body} for item in plans],
        "quizzes": [
            {"topic": item.topic, "correct": item.correct, "total": item.total, "score": item.score, "dayLabel": item.day_label}
            for item in quizzes
        ],
        "study": [{"topic": item.topic, "minutes": item.minutes} for item in sessions],
        "labs": [{"lessonId": item.lesson_id, "labId": item.lab_id, "passed": item.passed, "total": item.total} for item in labs],
        "certificates": [{"id": item.id, "title": item.title, "score": item.score} for item in certificates],
        "usage": [
            {"kind": item.kind, "inputTokens": item.input_tokens, "outputTokens": item.output_tokens, "costUsd": item.cost_usd}
            for item in usage
        ],
    }


async def _delete_account(db: AsyncSession, user: User) -> None:
    intake = await db.get(Intake, user.id)
    if intake is not None:
        await db.delete(intake)
    for model in (LearningPlan, QuizResult, StudySession, LabResult, LlmUsage, Certificate, Capstone, ReviewCard, AuthToken):
        rows = list(await db.scalars(select(model).where(model.user_id == user.id)))
        for row in rows:
            await db.delete(row)
    for model in (MentorAssignment, MentorComment, MentorGrade):
        rows = list(
            await db.scalars(
                select(model).where((model.mentor_id == user.id) | (model.learner_id == user.id))
            )
        )
        for row in rows:
            await db.delete(row)
    await db.delete(user)
    await db.commit()


def _set_cookie(response: Response, token: str) -> None:
    response.set_cookie(
        "coachsphere_session",
        token,
        httponly=True,
        samesite="lax",
        secure=False,
        max_age=7 * 24 * 3600,
        path="/",
    )
