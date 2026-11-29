import ssl
from collections.abc import AsyncIterator
from pathlib import Path
from urllib.parse import parse_qsl, urlencode, urlsplit, urlunsplit

from sqlalchemy.ext.asyncio import AsyncEngine, AsyncSession, async_sessionmaker, create_async_engine

from app.config import get_settings

_engine: AsyncEngine | None = None
_sessionmaker: async_sessionmaker[AsyncSession] | None = None
_url: str | None = None

_ASYNC_ONLY_QUERY = {"statement_cache_size", "prepared_statement_cache_size", "channel_binding"}
_SSL_OFF = {"disable", "allow", "prefer", "0", "false"}


def _query(url: str) -> tuple[object, list[tuple[str, str]]]:
    parts = urlsplit(url)
    return parts, parse_qsl(parts.query, keep_blank_values=True)


def _rebuild(parts, query: list[tuple[str, str]]) -> str:
    return urlunsplit((parts.scheme, parts.netloc, parts.path, urlencode(query), parts.fragment))


def ensure_sqlite_parent(url: str) -> None:
    """Create the directory for a SQLite file so Alembic can open it."""
    if not url.startswith("sqlite") or ":memory:" in url:
        return
    raw = url
    for prefix in ("sqlite+aiosqlite:///", "sqlite:///"):
        if raw.startswith(prefix):
            raw = raw[len(prefix) :]
            break
    else:
        return
    if not raw or raw.startswith(":memory:"):
        return
    path = Path(raw)
    if not path.is_absolute():
        path = Path.cwd() / path
    path.parent.mkdir(parents=True, exist_ok=True)


def sync_database_url(url: str) -> str:
    if url.startswith("sqlite"):
        return url.replace("sqlite+aiosqlite://", "sqlite://")
    if url.startswith("postgresql+asyncpg://"):
        url = "postgresql+psycopg://" + url[len("postgresql+asyncpg://") :]
    elif url.startswith("postgres://"):
        url = "postgresql+psycopg://" + url[len("postgres://") :]
    elif url.startswith("postgresql://"):
        url = "postgresql+psycopg://" + url[len("postgresql://") :]
    parts, query = _query(url)
    cleaned: list[tuple[str, str]] = []
    sslmode = None
    ssl_value = None
    for key, value in query:
        if key in _ASYNC_ONLY_QUERY or key == "channel_binding":
            continue
        if key == "sslmode":
            sslmode = value
            continue
        if key == "ssl":
            ssl_value = value
            continue
        cleaned.append((key, value))
    if sslmode:
        cleaned.append(("sslmode", sslmode))
    elif ssl_value and ssl_value.lower() not in _SSL_OFF:
        cleaned.append(("sslmode", "require" if ssl_value.lower() in {"true", "1"} else ssl_value))
    return _rebuild(parts, cleaned)


def prepare_async_engine(url: str, *, pool_size: int, max_overflow: int) -> tuple[str, dict]:
    """Return the async URL and create_async_engine kwargs.

    Neon and Supabase hand out libpq URLs with sslmode=require. asyncpg does not
    accept sslmode, so that flag becomes an SSL context. Pooler hosts also need
    a tiny pool and no prepared-statement cache.
    """
    if url.startswith("sqlite"):
        return url, {"pool_pre_ping": False}
    if url.startswith("postgres://"):
        url = "postgresql+asyncpg://" + url[len("postgres://") :]
    elif url.startswith("postgresql+psycopg://"):
        url = "postgresql+asyncpg://" + url[len("postgresql+psycopg://") :]
    elif url.startswith("postgresql://"):
        url = "postgresql+asyncpg://" + url[len("postgresql://") :]
    parts, query = _query(url)
    cleaned: list[tuple[str, str]] = []
    sslmode = None
    seen = set()
    statement_cache = 0
    for key, value in query:
        if key in {"sslmode", "ssl"}:
            sslmode = value
            continue
        if key == "channel_binding":
            continue
        if key == "statement_cache_size":
            statement_cache = int(value)
            continue
        cleaned.append((key, value))
        seen.add(key)
    if "prepared_statement_cache_size" not in seen:
        cleaned.append(("prepared_statement_cache_size", "0"))
    connect_args: dict = {"statement_cache_size": statement_cache}
    if sslmode and sslmode.lower() not in _SSL_OFF:
        connect_args["ssl"] = ssl.create_default_context()
    return _rebuild(parts, cleaned), {
        "pool_pre_ping": True,
        "pool_size": pool_size,
        "max_overflow": max_overflow,
        "connect_args": connect_args,
    }


def init_db(url: str | None = None) -> None:
    global _engine, _sessionmaker, _url
    settings = get_settings()
    database_url, kwargs = prepare_async_engine(
        url or settings.database_url,
        pool_size=settings.db_pool_size,
        max_overflow=settings.db_max_overflow,
    )
    if _engine is not None and _url == database_url:
        return
    _url = database_url
    _engine = create_async_engine(database_url, **kwargs)
    _sessionmaker = async_sessionmaker(_engine, expire_on_commit=False)


async def dispose_db() -> None:
    """Close pooled connections on the current loop so the next test can open new ones."""
    global _engine, _sessionmaker, _url
    engine = _engine
    _engine = None
    _sessionmaker = None
    _url = None
    if engine is not None:
        await engine.dispose()


async def get_db() -> AsyncIterator[AsyncSession]:
    if _sessionmaker is None:
        init_db()
    assert _sessionmaker is not None
    async with _sessionmaker() as session:
        yield session
