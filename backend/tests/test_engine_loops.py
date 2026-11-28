import asyncio
import os

from sqlalchemy import text

from app.db import dispose_db, init_db


def test_queries_work_on_successive_event_loops():
    async def ping() -> None:
        await dispose_db()
        init_db(os.environ["DATABASE_URL"])
        from app import db

        assert db._sessionmaker is not None
        async with db._sessionmaker() as session:
            await session.execute(text("select 1"))
        await dispose_db()

    asyncio.run(ping())
    asyncio.run(ping())
