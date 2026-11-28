from collections.abc import AsyncIterator

from sqlalchemy.ext.asyncio import AsyncEngine, AsyncSession, async_sessionmaker, create_async_engine

from app.config import get_settings

_engine: AsyncEngine | None = None
_sessionmaker: async_sessionmaker[AsyncSession] | None = None


def sync_database_url(url: str) -> str:
    return (
        url.replace("sqlite+aiosqlite://", "sqlite://")
        .replace("postgresql+asyncpg://", "postgresql+psycopg://")
    )


def init_db(url: str | None = None) -> None:
    global _engine, _sessionmaker
    database_url = url or get_settings().database_url
    _engine = create_async_engine(database_url, pool_pre_ping=not database_url.startswith("sqlite"))
    _sessionmaker = async_sessionmaker(_engine, expire_on_commit=False)


async def get_db() -> AsyncIterator[AsyncSession]:
    if _sessionmaker is None:
        init_db()
    assert _sessionmaker is not None
    async with _sessionmaker() as session:
        yield session
