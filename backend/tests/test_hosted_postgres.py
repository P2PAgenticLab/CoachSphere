import ssl
from urllib.parse import parse_qs, urlsplit

from app.config import get_settings
from app.db import prepare_async_engine, sync_database_url


def test_sslmode_require_is_tls_for_asyncpg_and_kept_for_alembic():
    url = "postgresql://learner:secret@ep-example-pooler.us-east-1.aws.neon.tech/neondb?sslmode=require"
    async_url, kwargs = prepare_async_engine(url, pool_size=2, max_overflow=0)
    assert async_url.startswith("postgresql+asyncpg://")
    assert "sslmode=" not in async_url
    assert "prepared_statement_cache_size=0" in async_url
    assert "statement_cache_size" not in parse_qs(urlsplit(async_url).query)
    assert kwargs["connect_args"]["statement_cache_size"] == 0
    assert kwargs["pool_pre_ping"] is True
    assert kwargs["pool_size"] == 2
    assert kwargs["max_overflow"] == 0
    assert isinstance(kwargs["connect_args"]["ssl"], ssl.SSLContext)
    sync = sync_database_url(url)
    assert sync.startswith("postgresql+psycopg://")
    assert "sslmode=require" in sync
    assert "statement_cache_size" not in sync


def test_pool_knobs_come_from_the_environment(monkeypatch):
    monkeypatch.setenv("DB_POOL_SIZE", "3")
    monkeypatch.setenv("DB_MAX_OVERFLOW", "1")
    get_settings.cache_clear()
    try:
        settings = get_settings()
        assert settings.db_pool_size == 3
        assert settings.db_max_overflow == 1
        _url, kwargs = prepare_async_engine(
            "postgresql+asyncpg://learner:secret@aws-0-us-east-1.pooler.supabase.com:6543/postgres?sslmode=require",
            pool_size=settings.db_pool_size,
            max_overflow=settings.db_max_overflow,
        )
        assert kwargs["pool_size"] == 3
        assert kwargs["max_overflow"] == 1
        assert kwargs["pool_pre_ping"] is True
    finally:
        get_settings.cache_clear()


def test_sqlite_keeps_a_local_pool():
    url, kwargs = prepare_async_engine("sqlite+aiosqlite:///./data/coachsphere.sqlite", pool_size=2, max_overflow=0)
    assert url.startswith("sqlite+aiosqlite://")
    assert kwargs == {"pool_pre_ping": False}
