from app.config import Settings
from app.db import sync_database_url


def test_local_default_stays_sqlite():
    default = Settings.model_fields["database_url"].default
    assert str(default).startswith("sqlite+aiosqlite://")


def test_alembic_rewrites_asyncpg_to_psycopg():
    url = "postgresql+asyncpg://coach:coach@localhost:5432/coachsphere"
    assert sync_database_url(url) == "postgresql+psycopg://coach:coach@localhost:5432/coachsphere"
