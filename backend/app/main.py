import os
from collections.abc import AsyncIterator
from contextlib import asynccontextmanager
from pathlib import Path

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import get_settings
from app.db import init_db
from app.logging_config import configure_logging
from app.routers.accounts import router as accounts_router

configure_logging()
settings = get_settings()
if settings.database_url.startswith("sqlite"):
    Path("data").mkdir(parents=True, exist_ok=True)
init_db()

@asynccontextmanager
async def _lifespan(_app: FastAPI) -> AsyncIterator[None]:
    if os.environ.get("SEED_DEMO") == "1":
        from app.db import _sessionmaker
        from app.seed import seed_demo

        assert _sessionmaker is not None
        async with _sessionmaker() as session:
            await seed_demo(session)
    yield


app = FastAPI(title="CoachSphere API", version="0.1.0", lifespan=_lifespan)
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origin_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
app.include_router(accounts_router)


@app.get("/healthz")
async def healthz() -> dict:
    return {"status": "ok"}
