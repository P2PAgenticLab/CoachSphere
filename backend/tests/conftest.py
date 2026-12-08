import os
import subprocess
import sys
from pathlib import Path

import pytest
from httpx import ASGITransport, AsyncClient

BACKEND = Path(__file__).resolve().parents[1]
DB_FILE = BACKEND / "data" / "pytest.sqlite"


def _prepare_database() -> None:
    configured = os.environ.get("DATABASE_URL", "")
    if configured.startswith("postgresql"):
        os.environ["DATABASE_URL"] = configured
    else:
        if DB_FILE.exists():
            DB_FILE.unlink()
        DB_FILE.parent.mkdir(parents=True, exist_ok=True)
        os.environ["DATABASE_URL"] = f"sqlite+aiosqlite:///{DB_FILE}"
    os.environ["JWT_SECRET"] = "test-secret"
    os.environ["ADMIN_EMAILS"] = "admin@p2psofttek.com,csv-admin@p2psofttek.com,metrics-admin@p2psofttek.com,org-admin@p2psofttek.com,content-admin@p2psofttek.com,seats-admin@p2psofttek.com,board-admin@p2psofttek.com,mentor-admin@p2psofttek.com,funnel-admin@p2psofttek.com,page-admin@p2psofttek.com,bulk-admin@p2psofttek.com,note-admin@p2psofttek.com,brand-admin@p2psofttek.com,session-admin@p2psofttek.com,digest-admin@p2psofttek.com,audit-admin@p2psofttek.com,sso-owner@p2psofttek.com,review-admin@p2psofttek.com,grade-admin@p2psofttek.com,progress-admin@p2psofttek.com,assess-admin@p2psofttek.com,assess-owner@p2psofttek.com"
    subprocess.run(
        [sys.executable, "-m", "alembic", "upgrade", "head"],
        cwd=BACKEND,
        check=True,
        env=os.environ.copy(),
    )


_prepare_database()

from app.config import get_settings
from app.db import dispose_db, init_db
from app.main import app

get_settings.cache_clear()
init_db(os.environ["DATABASE_URL"])


@pytest.fixture(autouse=True)
async def _engine_per_test():
    from app.rate_limit import reset

    reset()
    await dispose_db()
    init_db(os.environ["DATABASE_URL"])
    yield
    reset()
    await dispose_db()


@pytest.fixture
async def client():
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as http:
        yield http


async def signup(client: AsyncClient, email: str, password: str = "super-secret", name: str = "Learner") -> dict:
    response = await client.post(
        "/v1/auth/signup",
        json={"email": email, "password": password, "display_name": name},
    )
    assert response.status_code == 201, response.text
    return response.json()
