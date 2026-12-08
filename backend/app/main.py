import logging
import os
from collections.abc import AsyncIterator
from contextlib import asynccontextmanager
from pathlib import Path

from alembic.config import Config
from alembic.script import ScriptDirectory
from fastapi import Depends, FastAPI, HTTPException
from sqlalchemy import text
from fastapi.middleware.cors import CORSMiddleware
from starlette.middleware.base import BaseHTTPMiddleware
from starlette.requests import Request
from starlette.responses import Response
from sqlalchemy.ext.asyncio import AsyncSession

from app.config import get_settings
from app.db import ensure_sqlite_parent, get_db, init_db, sync_database_url
from app.llm import usage_summary
from app.logging_config import RequestIdMiddleware, configure_logging
from app.models import User
from app.security import current_admin, require_runtime_secret
from app.routers.accounts import router as accounts_router
from app.routers.funnel import router as funnel_router
from app.routers.capstones import router as capstones_router
from app.routers.mentors import router as mentors_router
from app.routers.gaps import router as gaps_router
from app.routers.content_admin import router as content_admin_router
from app.routers.assessments import router as assessments_router
from app.routers.interview import router as interview_router
from app.routers.interview_track import router as interview_track_router
from app.routers.orgs import router as orgs_router
from app.routers.coach import router as coach_router
from app.routers.audit import router as audit_router
from app.routers.sso import router as sso_router
from app.routers.memory import router as memory_router
from app.routers.sessions import router as sessions_router
from app.routers.digest import router as digest_router
from app.routers.notifications import router as notifications_router
from app.routers.profile import router as profile_router
from app.routers.recovery import router as recovery_router

configure_logging()
logger = logging.getLogger("coachsphere.storage")
settings = get_settings()
ensure_sqlite_parent(sync_database_url(settings.database_url))
init_db()


def _migrate_sqlite() -> None:
    """SQLite lives on this instance's disk, so Alembic runs here rather than in a separate job."""
    url = sync_database_url(get_settings().database_url)
    if not url.startswith("sqlite"):
        return
    from alembic import command

    ensure_sqlite_parent(url)
    backend = Path(__file__).resolve().parents[1]
    cfg = Config(str(backend / "alembic.ini"))
    cfg.set_main_option("script_location", str(backend / "alembic"))
    cfg.set_main_option("sqlalchemy.url", url.replace("%", "%%"))
    command.upgrade(cfg, "head")

@asynccontextmanager
async def _lifespan(_app: FastAPI) -> AsyncIterator[None]:
    settings = get_settings()
    require_runtime_secret(settings.env, settings.jwt_secret)
    _migrate_sqlite()
    if sync_database_url(get_settings().database_url).startswith("sqlite") and get_settings().env.lower() in {
        "staging",
        "production",
    }:
        logger.warning(
            "SQLite on this instance is ephemeral. Set DEPLOY_DB=postgres and a Postgres DATABASE_URL before real learners use this service."
        )
    if os.environ.get("SEED_DEMO") == "1":
        from app.db import _sessionmaker
        from app.seed import demo_seed_allowed, seed_demo

        if not demo_seed_allowed():
            raise RuntimeError("SEED_DEMO is refused when ENV=production")
        assert _sessionmaker is not None
        async with _sessionmaker() as session:
            await seed_demo(session)
    if get_settings().admin_bootstrap_email.strip():
        from app.bootstrap import apply_bootstrap
        from app.db import _sessionmaker

        assert _sessionmaker is not None
        async with _sessionmaker() as session:
            await apply_bootstrap(session)
    yield


class SecurityHeadersMiddleware(BaseHTTPMiddleware):
    async def dispatch(self, request: Request, call_next) -> Response:
        response = await call_next(request)
        response.headers["X-Content-Type-Options"] = "nosniff"
        response.headers["X-Frame-Options"] = "DENY"
        response.headers["Referrer-Policy"] = "no-referrer"
        return response


app = FastAPI(title="CoachSphere API", version="0.1.0", lifespan=_lifespan)
app.add_middleware(SecurityHeadersMiddleware)
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origin_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
    expose_headers=["X-Request-ID"],
)
app.add_middleware(RequestIdMiddleware)
app.include_router(accounts_router)
app.include_router(funnel_router)
app.include_router(capstones_router)
app.include_router(mentors_router)
app.include_router(gaps_router)
app.include_router(content_admin_router)
app.include_router(interview_router)
app.include_router(assessments_router)
app.include_router(interview_track_router)
app.include_router(orgs_router)
app.include_router(coach_router)
app.include_router(audit_router)
app.include_router(sso_router)
app.include_router(memory_router)
app.include_router(sessions_router)
app.include_router(digest_router)
app.include_router(notifications_router)
app.include_router(profile_router)
app.include_router(recovery_router)


def _migration_head() -> str:
    backend = Path(__file__).resolve().parents[1]
    cfg = Config(str(backend / "alembic.ini"))
    cfg.set_main_option("script_location", str(backend / "alembic"))
    heads = ScriptDirectory.from_config(cfg).get_heads()
    if len(heads) != 1:
        raise RuntimeError("migrations have more than one head")
    return heads[0]


@app.get("/healthz")
async def healthz() -> dict:
    return {"status": "ok"}


@app.get("/readyz")
async def readyz(db: AsyncSession = Depends(get_db)) -> dict:
    try:
        await db.execute(text("SELECT 1"))
        current = await db.scalar(text("SELECT version_num FROM alembic_version"))
        head = _migration_head()
    except Exception as error:
        raise HTTPException(status_code=503, detail={"status": "not_ready", "database": False}) from error
    if str(current) != head:
        raise HTTPException(
            status_code=503,
            detail={"status": "not_ready", "database": True, "migrations": "behind"},
        )
    storage = "ephemeral" if sync_database_url(get_settings().database_url).startswith("sqlite") else "durable"
    return {"status": "ready", "database": True, "migrations": str(current), "storage": storage}


@app.get("/metrics")
async def metrics(_: User = Depends(current_admin), db: AsyncSession = Depends(get_db)) -> Response:
    lines = ["# CoachSphere tokens and cost per learner per day"]
    for row in await usage_summary(db):
        email = str(row["email"]).replace("\\", "").replace('"', "")
        lines.append(f'coachsphere_llm_tokens{{email="{email}",day="{row["day"]}"}} {row["tokens"]}')
        lines.append(f'coachsphere_llm_cost_usd{{email="{email}",day="{row["day"]}"}} {row["costUsd"]}')
    return Response("\n".join(lines) + "\n", media_type="text/plain")
