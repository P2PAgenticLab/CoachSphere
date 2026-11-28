import os
from collections.abc import AsyncIterator
from contextlib import asynccontextmanager
from pathlib import Path

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from starlette.middleware.base import BaseHTTPMiddleware
from starlette.requests import Request
from starlette.responses import Response

from app.config import get_settings
from app.db import init_db
from app.logging_config import configure_logging
from app.routers.accounts import router as accounts_router
from app.routers.coach import router as coach_router

configure_logging()
settings = get_settings()
if settings.database_url.startswith("sqlite"):
    Path("data").mkdir(parents=True, exist_ok=True)
init_db()

@asynccontextmanager
async def _lifespan(_app: FastAPI) -> AsyncIterator[None]:
    if os.environ.get("SEED_DEMO") == "1":
        from app.db import _sessionmaker
        from app.seed import demo_seed_allowed, seed_demo

        if not demo_seed_allowed():
            raise RuntimeError("SEED_DEMO is refused when ENV=production")
        assert _sessionmaker is not None
        async with _sessionmaker() as session:
            await seed_demo(session)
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
)
app.include_router(accounts_router)
app.include_router(coach_router)


@app.get("/healthz")
async def healthz() -> dict:
    return {"status": "ok"}
